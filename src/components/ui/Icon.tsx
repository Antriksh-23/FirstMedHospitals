import { Heart, Brain, Bone, Baby, Smile, Ear, Stethoscope, Ambulance, Activity, Dna, Scan } from 'lucide-react';

const iconMap: Record<string, any> = {
  Heart,
  Brain,
  Bone,
  Baby,
  Smile,
  Ear,
  Stethoscope,
  Ambulance,
  Activity,
  Dna,
  Scan
};

export const DynamicIcon = ({ name, className }: { name: string, className?: string }) => {
  const IconComponent = iconMap[name] || Heart;
  return <IconComponent className={className} />;
};
