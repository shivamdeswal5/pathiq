export const DEPTH_PORTRAIT_CONFIG = {
  parallaxStrength: 0.024,
  scrollZoomFactor: 0.075,
  pointerDamping: 0.08,
  maxDevicePixelRatio: 2,
  fadeTransitionMs: 500,
  particleCount: 42,
  particleFocusX: 0.62,
  particleFocusY: 0.56,
  rimIntensity: 0.34,
} as const;

export const PORTRAIT_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export const PORTRAIT_FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;

  uniform sampler2D uTexture;
  uniform vec2 uResolution;
  uniform vec2 uImageResolution;
  uniform vec2 uMouse;
  uniform float uScroll;
  uniform float uTime;
  uniform float uStrength;
  uniform float uRimIntensity;

  varying vec2 vUv;

  float computePortraitLuma(vec3 color) {
    return dot(color, vec3(0.299, 0.587, 0.114));
  }

  vec2 computeCoverUv(vec2 uv, vec2 screenRes, vec2 imageRes) {
    float screenAspect = screenRes.x / max(screenRes.y, 1.0);
    float imageAspect = imageRes.x / max(imageRes.y, 1.0);
    vec2 scale = vec2(1.0);

    if (screenAspect > imageAspect) {
      scale.y = imageAspect / screenAspect;
    } else {
      scale.x = screenAspect / imageAspect;
    }

    vec2 centered = (uv - 0.5) * scale + 0.5;
    // Slight focal anchor toward right-subject & upper-center framing
    float zoom = 1.0 + clamp(uScroll, 0.0, 1.0) * 0.075;
    return (centered - vec2(0.55, 0.45)) / zoom + vec2(0.55, 0.45);
  }

  float sampleSoftDepth(vec2 uv) {
    vec2 texel = vec2(0.012, 0.012);
    float center = computePortraitLuma(texture2D(uTexture, uv).rgb);
    float left = computePortraitLuma(texture2D(uTexture, clamp(uv - vec2(texel.x, 0.0), 0.002, 0.998)).rgb);
    float right = computePortraitLuma(texture2D(uTexture, clamp(uv + vec2(texel.x, 0.0), 0.002, 0.998)).rgb);
    float up = computePortraitLuma(texture2D(uTexture, clamp(uv + vec2(0.0, texel.y), 0.002, 0.998)).rgb);
    float down = computePortraitLuma(texture2D(uTexture, clamp(uv - vec2(0.0, texel.y), 0.002, 0.998)).rgb);

    float smoothLum = (center * 2.0 + left + right + up + down) / 6.0;
    float subjectZone = smoothstep(0.95, 0.22, distance(uv, vec2(0.64, 0.48)));
    return mix(smoothLum * 0.65, max(smoothLum, subjectZone), 0.55);
  }

  void main() {
    vec2 coverUv = computeCoverUv(vUv, uResolution, uImageResolution);
    float depth = sampleSoftDepth(clamp(coverUv, 0.002, 0.998));

    // Parallax offset proportional to subject proximity
    vec2 offset = vec2(uMouse.x, -uMouse.y) * (depth - 0.35) * uStrength;
    vec2 displacedUv = clamp(coverUv - offset, 0.002, 0.998);

    vec4 baseColor = texture2D(uTexture, displacedUv);

    // Subtle edge gradient for volumetric clinical #17C9B0 rim light
    float dx = sampleSoftDepth(clamp(displacedUv + vec2(0.006, 0.0), 0.002, 0.998)) - depth;
    float dy = sampleSoftDepth(clamp(displacedUv + vec2(0.0, 0.006), 0.002, 0.998)) - depth;
    float edgeMask = clamp(length(vec2(dx, dy)) * 6.5, 0.0, 1.0);

    float sweep = 0.5 + 0.5 * sin(uTime * 0.8 + displacedUv.y * 4.5 + uScroll * 5.0);
    vec3 tealRim = vec3(0.09, 0.788, 0.69); // #17C9B0

    vec3 finalRgb = baseColor.rgb + tealRim * edgeMask * uRimIntensity * (0.35 + 0.65 * sweep);
    gl_FragColor = vec4(finalRgb, baseColor.a);
  }
`;
