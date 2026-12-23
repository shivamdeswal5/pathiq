'use client';

import { useRef, useState } from 'react';
import { Network, Sparkles } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { ScrollReveal, TextReveal } from '@/components/motion';
import { CursorSpotlight } from '@/components/animations';
import {
  LAB_NETWORK_CORE,
  LAB_NETWORK_INPUTS,
  LAB_NETWORK_OUTPUTS,
  type LabNetworkNodeData,
} from './lab-network-section.constants';
import { NetworkBeams } from './_components/network-beams';
import { NetworkNode } from './_components/network-node';

export function LabNetworkSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLButtonElement>(null);

  const inputRef0 = useRef<HTMLButtonElement>(null);
  const inputRef1 = useRef<HTMLButtonElement>(null);
  const inputRef2 = useRef<HTMLButtonElement>(null);
  const outputRef0 = useRef<HTMLButtonElement>(null);
  const outputRef1 = useRef<HTMLButtonElement>(null);
  const outputRef2 = useRef<HTMLButtonElement>(null);

  const inputRefs = [inputRef0, inputRef1, inputRef2];
  const outputRefs = [outputRef0, outputRef1, outputRef2];

  const [selectedNode, setSelectedNode] = useState<LabNetworkNodeData>(LAB_NETWORK_CORE);

  return (
    <section
      id="network"
      className="py-24 bg-[#0B1522] text-[#F4F5F2] relative overflow-hidden border-b border-[#20344D]"
    >
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <ScrollReveal direction="down">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-[0.18em] bg-[#152538] text-[#17C9B0] border border-[#20344D]">
              <Network className="w-3.5 h-3.5" />
              <span>Connected Architecture</span>
            </div>
          </ScrollReveal>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            <TextReveal text="Every Counter, Bench & Doctor" />{' '}
            <span className="text-gradient-teal block sm:inline">
              on One Shared Record.
            </span>
          </h2>

          <ScrollReveal direction="up" delay={0.12}>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Click any station below to see how intake, bench entry, outsourced tests, and billing
              stay synchronized without duplicate re-typing.
            </p>
          </ScrollReveal>
        </div>

        <div
          ref={stageRef}
          className="relative max-w-5xl mx-auto rounded-3xl bg-[#101D2D] border border-[#20344D] p-5 sm:p-10 shadow-2xl overflow-hidden"
        >
          <CursorSpotlight size={320} />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-center">
            <div className="space-y-4">
              <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 text-center md:text-left">
                Sample &amp; Bench Inputs
              </p>
              {LAB_NETWORK_INPUTS.map((node, index) => (
                <NetworkNode
                  key={node.id}
                  ref={inputRefs[index]}
                  node={node}
                  isSelected={selectedNode.id === node.id}
                  onSelect={setSelectedNode}
                />
              ))}
            </div>

            <div className="flex flex-col items-center justify-center py-2">
              <button
                ref={coreRef}
                type="button"
                onClick={() => setSelectedNode(LAB_NETWORK_CORE)}
                aria-pressed={selectedNode.id === LAB_NETWORK_CORE.id}
                className={`relative z-20 w-36 h-36 sm:w-40 sm:h-40 rounded-full border-2 flex flex-col items-center justify-center text-center p-4 transition-all duration-300 cursor-pointer ${
                  selectedNode.id === LAB_NETWORK_CORE.id
                    ? 'bg-[#152538] border-[#17C9B0] shadow-2xl shadow-[#17C9B0]/25 scale-105'
                    : 'bg-[#0B1522] border-[#17C9B0]/45 hover:border-[#17C9B0]'
                }`}
              >
                <div className="w-11 h-11 rounded-2xl bg-[#17C9B0]/15 border border-[#17C9B0]/40 flex items-center justify-center text-[#17C9B0] mb-2">
                  <Sparkles className="w-5 h-5" />
                </div>
                <span className="font-display text-sm font-bold text-[#F4F5F2] leading-tight">
                  Pathiq OS
                </span>
                <span className="text-[10px] font-mono text-[#17C9B0] mt-1">
                  Shared Lab Record
                </span>
              </button>
            </div>

            <div className="space-y-4">
              <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 text-center md:text-right">
                Clinical &amp; Financial Outputs
              </p>
              {LAB_NETWORK_OUTPUTS.map((node, index) => (
                <NetworkNode
                  key={node.id}
                  ref={outputRefs[index]}
                  node={node}
                  isSelected={selectedNode.id === node.id}
                  onSelect={setSelectedNode}
                />
              ))}
            </div>
          </div>

          <NetworkBeams
            containerRef={stageRef}
            coreRef={coreRef}
            inputRefs={inputRefs}
            outputRefs={outputRefs}
          />

          <div className="relative z-10 mt-8 pt-5 border-t border-[#20344D] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#17C9B0] font-semibold">
                  {selectedNode.title}
                </span>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#152538] text-[#17C9B0] border border-[#20344D]">
                  {selectedNode.metric}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                {selectedNode.detail}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
