'use client';

import type { ComponentType } from 'react';
import type { StoryActId } from '../../storytelling-section.constants';
import { CbcPanicSim } from '../cbc-panic-sim';
import { LetterheadAlignSim } from '../letterhead-align-sim';
import { ThermalBarcodeSim } from '../thermal-barcode-sim';
import { WhatsAppDispatchSim } from '../whatsapp-dispatch-sim';

const SIMULATION_REGISTRY: Record<StoryActId, ComponentType> = {
  intake: ThermalBarcodeSim,
  bench: CbcPanicSim,
  letterhead: LetterheadAlignSim,
  whatsapp: WhatsAppDispatchSim,
};

export function ActSimulationView({ actId }: { actId: StoryActId }) {
  const SimComponent = SIMULATION_REGISTRY[actId];
  return <SimComponent />;
}
