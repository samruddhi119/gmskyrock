import React from 'react';
import {
  Wrench,
  ThermometerSnowflake,
  Layers,
  Wind,
  Paintbrush,
  Flame,
  PackageCheck,
  ShieldCheck,
  Volume2,
  Users,
  Award,
  Clock,
  Sliders,
  Zap,
  ThumbsUp,
  MessageSquare,
  ClipboardCheck,
  Hammer,
  CheckCircle2,
} from 'lucide-react';

const iconMap = {
  Wrench,
  ThermometerSnowflake,
  Layers,
  Wind,
  Paintbrush,
  Flame,
  PackageCheck,
  ShieldCheck,
  Volume2,
  Users,
  Award,
  Clock,
  Sliders,
  Zap,
  ThumbsUp,
  MessageSquare,
  ClipboardCheck,
  Hammer,
  CheckCircle2,
};

export default function IconMapper({ name, className = 'w-6 h-6' }) {
  const Icon = iconMap[name] || Wrench;
  return <Icon className={className} aria-hidden="true" />;
}
