import {
  HeartPulse,
  Droplets,
  Flame,
  Wind,
  Bone,
  Zap,
  Thermometer,
  ShieldCheck,
} from 'lucide-react';
import type { FirstAidGuide } from '../types';

interface Props {
  name: FirstAidGuide['icon'];
  size?: number;
}

export function GuideIcon({ name, size = 20 }: Props) {
  switch (name) {
    case 'heart':
      return <HeartPulse size={size} />;
    case 'droplet':
      return <Droplets size={size} />;
    case 'flame':
      return <Flame size={size} />;
    case 'wind':
      return <Wind size={size} />;
    case 'bone':
      return <Bone size={size} />;
    case 'zap':
      return <Zap size={size} />;
    case 'thermometer':
      return <Thermometer size={size} />;
    case 'shield':
      return <ShieldCheck size={size} />;
  }
}
