import { 
  LayoutDashboard, 
  BarChart3, 
  CloudUpload, 
  Lightbulb, 
  Bell, 
  TrendingUp, 
  CheckCircle2, 
  AlertTriangle, 
  FileText,
  Clock,
  Truck,
  Gavel,
  CalendarDays,
  ChevronRight,
  Search,
  MoreVertical,
  ArrowUpRight,
  ArrowDownRight,
  Map as MapIcon,
  Info,
  Receipt
} from 'lucide-react';

export type Screen = 'dashboard' | 'reports' | 'upload' | 'insights' | 'vouchers';

export interface NavItem {
  id: Screen;
  label: string;
  icon: any;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'vouchers', label: 'Comprobantes', icon: Receipt },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
  { id: 'upload', label: 'Upload', icon: CloudUpload },
  { id: 'insights', label: 'Insights', icon: Lightbulb },
];
