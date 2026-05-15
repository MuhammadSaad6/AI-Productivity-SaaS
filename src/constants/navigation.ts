import { Home, MessageSquare, FileText, CheckCircle2, Code2, Image, Clock, Settings2 } from 'lucide-react';

export const navigationItems = [
  { label: 'Dashboard Home', href: '/dashboard', icon: Home },
  { label: 'AI Chat', href: '/dashboard/chat', icon: MessageSquare },
  { label: 'Summarizer', href: '/dashboard/summarizer', icon: FileText },
  { label: 'Grammar Fixer', href: '/dashboard/grammar', icon: CheckCircle2 },
  { label: 'Code Explainer', href: '/dashboard/code-explainer', icon: Code2 },
  { label: 'Image Generator', href: '/dashboard/image-generator', icon: Image },
  { label: 'History', href: '/dashboard/history', icon: Clock },
  { label: 'Settings', href: '/dashboard/settings', icon: Settings2 }
];
