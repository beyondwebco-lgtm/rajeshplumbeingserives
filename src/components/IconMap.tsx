import {
  AlertCircle,
  ArrowDownCircle,
  Building2,
  CheckCheck,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  Cylinder,
  Droplet,
  Droplets,
  Gauge,
  GitBranch,
  HeartHandshake,
  MessageSquare,
  MessagesSquare,
  PhoneCall,
  Pipette,
  RefreshCw,
  ShowerHead,
  Sparkles,
  UtensilsCrossed,
  Waves,
  Wrench,
  type LucideProps,
} from "lucide-react";

const iconRegistry = {
  AlertCircle,
  ArrowDownCircle,
  Building2,
  CheckCheck,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  Cylinder,
  Droplet,
  Droplets,
  Gauge,
  GitBranch,
  HeartHandshake,
  MessageSquare,
  MessagesSquare,
  Overflow: Waves,
  PhoneCall,
  Pipette,
  RefreshCw,
  ShowerHead,
  Sparkles,
  UtensilsCrossed,
  Waves,
  Wrench,
};

export type IconName = keyof typeof iconRegistry;

interface IconProps extends LucideProps {
  name: IconName;
}

export function DynamicIcon({ name, ...props }: IconProps) {
  const Component = iconRegistry[name] ?? Wrench;
  return <Component {...props} />;
}
