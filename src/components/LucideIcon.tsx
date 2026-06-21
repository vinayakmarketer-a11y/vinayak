import React from 'react';
import { 
  GraduationCap, 
  BookMarked, 
  TrendingUp, 
  Building2, 
  Search, 
  Target, 
  Users, 
  Cpu, 
  FileText, 
  Mail, 
  Play, 
  Percent, 
  Sparkles, 
  Palette, 
  Code, 
  LineChart, 
  Briefcase, 
  Flame, 
  Hourglass, 
  Award, 
  Globe, 
  Laptop, 
  Compass, 
  BookOpen, 
  Rocket, 
  Sliders, 
  Building, 
  Phone, 
  MapPin, 
  ChevronDown, 
  CheckCircle2, 
  Check, 
  Map, 
  Send, 
  Star, 
  Menu, 
  X, 
  ExternalLink,
  MessageCircle,
  Eye,
  Settings,
  AlertCircle,
  Trash2
} from 'lucide-react';

const icons: { [key: string]: React.ComponentType<{ className?: string; size?: number }> } = {
  GraduationCap,
  BookMarked,
  TrendingUp,
  Building2,
  Search,
  Target,
  Users,
  Cpu,
  FileText,
  Mail,
  Play,
  Percent,
  Sparkles,
  Palette,
  Code,
  LineChart,
  Briefcase,
  Flame,
  Hourglass,
  Award,
  Globe,
  Laptop,
  Compass,
  BookOpen,
  Rocket,
  Sliders,
  Building,
  Phone,
  MapPin,
  ChevronDown,
  CheckCircle2,
  Check,
  Map,
  Send,
  Star,
  Menu,
  X,
  ExternalLink,
  MessageCircle,
  Eye,
  Settings,
  AlertCircle,
  Trash2
};

interface LucideIconProps {
  name: string;
  className?: string;
  size?: number;
  key?: React.Key;
}

export default function LucideIcon({ name, className = '', size = 20 }: LucideIconProps) {
  // Graceful fallback for brand-specific or custom matches
  let IconComponent = icons[name];
  
  if (!IconComponent) {
    if (name === 'SearchCode') IconComponent = Code;
    else if (name === 'Globe2') IconComponent = Globe;
    else IconComponent = Sparkles; // Safe default
  }

  return <IconComponent className={className} size={size} />;
}
