import { Hand, Footprints, Layers, Waves, Activity, CircleDot, type LucideProps } from 'lucide-react';
import type { Treatment } from '../data/business';

const ICONS: Record<Treatment['icon'], typeof Hand> = {
  hand: Hand,
  footprints: Footprints,
  layers: Layers,
  waves: Waves,
  activity: Activity,
  'circle-dot': CircleDot,
};

interface TreatmentIconProps extends LucideProps {
  icon: Treatment['icon'];
}

export default function TreatmentIcon({ icon, ...props }: TreatmentIconProps) {
  const Icon = ICONS[icon];
  return <Icon {...props} />;
}
