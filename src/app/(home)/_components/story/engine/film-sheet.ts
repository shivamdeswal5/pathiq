import { Color, Mesh, PlaneGeometry, ShaderMaterial, Vector2, Vector4, type Texture } from 'three';

const VERTEX = /* glsl */ `
  varying vec2 at;
  void main() { at = vec2(uv.x, 1. - uv.y); gl_Position = vec4(position.xy, 1., 1.); }
`;

const FRAGMENT = /* glsl */ `
  varying vec2 at;
  uniform sampler2D first, second;
  uniform vec4 firstView, secondView, box;
  uniform vec2 size;
  uniform float corner, blend, paper, shade;
  uniform vec3 paperColor, shadeColor;
  void main() {
    vec2 px = at * size, half_ = box.zw * .5, q = abs(px - box.xy - half_) - half_ + corner;
    float edge = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - corner;
    vec3 film = mix(texture2D(first, (px - firstView.xy) / firstView.zw).rgb, texture2D(second, (px - secondView.xy) / secondView.zw).rgb, blend);
    float behindText = smoothstep(.2, .8, at.y) * (size.x > size.y ? 1. - smoothstep(.3, .85, at.x) : 1.);
    film = mix(film, shadeColor, behindText * shade);
    gl_FragColor = vec4(mix(paperColor, film, (1. - smoothstep(-.7, .7, edge)) * (1. - paper)), 1.);
    #include <colorspace_fragment>
  }
`;

/** One sheet over the whole screen: the paper, and on it the film in a box with round corners. Views and box are x, y, width, height in pixels. */
export function makeFilmSheet([first, second]: readonly [Texture, Texture]) {
  const uniforms = {
    first: { value: first },
    second: { value: second },
    firstView: { value: new Vector4() },
    secondView: { value: new Vector4() },
    box: { value: new Vector4() },
    size: { value: new Vector2() },
    corner: { value: 0 },
    /** From the first frame to the second. */
    blend: { value: 0 },
    /** 1 is only paper. */
    paper: { value: 0 },
    /** How dark the film is behind the white text. */
    shade: { value: 0 },
    paperColor: { value: new Color('#eef3f3') },
    shadeColor: { value: new Color('#06323a') },
  };
  const mesh = new Mesh(
    new PlaneGeometry(2, 2),
    new ShaderMaterial({ uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT, depthTest: false, depthWrite: false, toneMapped: false }),
  );
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return { mesh, uniforms };
}
