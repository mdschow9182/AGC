import { cn } from "@/lib/utils";
import agrogasLogo from "@/assets/agrogas-logo.png";
import {
  LayoutDashboard,
  Gauge,
  Settings,
  Truck,
  Droplets,
  TrendingUp,
  FileText,
  Bell,
  Wrench,
  ChevronLeft,
  Flame,
  Network,
  Menu,
  X,
  Sparkles,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ROUTES } from "@/lib/routes";

interface NavItem {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  href: string;
  badge?: number;
}

const navItems: NavItem[] = [
  { icon: LayoutDashboard, label: "Dashboard", href: ROUTES.home },
  { icon: Network, label: "Architecture", href: ROUTES.architecture },
  { icon: Gauge, label: "Sensors", href: ROUTES.sensors },
  { icon: Settings, label: "Equipment", href: ROUTES.equipment },
  { icon: Truck, label: "Feedstock", href: ROUTES.feedstock },
  { icon: Flame, label: "Gas Purification", href: ROUTES.purification },
  { icon: Droplets, label: "Digestate", href: ROUTES.digestate },
  { icon: Wrench, label: "Maintenance", href: ROUTES.maintenance, badge: 3 },
  { icon: TrendingUp, label: "Analytics", href: ROUTES.analytics },
  { icon: Sparkles, label: "AI Center", href: ROUTES.ai },
  { icon: FileText, label: "Reports", href: ROUTES.reports },
  { icon: Bell, label: "Alerts", href: ROUTES.alerts, badge: 5 },
  { icon: User, label: "Profile", href: "/profile" },
];

interface SidebarProps {
  currentPath?: string;
  onNavigate?: (path: string) => void;
}

export function Sidebar({}: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleNav = (href: string) => {
    navigate(href);
  };

  const SidebarBody = (
    <aside
      className={cn(
        "h-screen bg-sidebar border-r border-sidebar-border flex flex-col transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-sidebar-border">
        {!collapsed && (
          <div className="flex items-center gap-2 min-w-0">
            <img src={agrogasLogo} alt="AgroGas Cluster" className="w-9 h-9 rounded-lg object-contain shrink-0" />
            <div className="flex flex-col min-w-0">
              <div className="truncate">
                <span className="font-bold text-foreground">AgroGas</span>
                <span className="text-primary font-bold"> Cluster</span>
              </div>
              <span className="text-[9px] leading-tight text-muted-foreground">
                IoT-Based Smart Biogas System<br />for Rural Communities
              </span>
            </div>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="shrink-0 hidden md:inline-flex"
          onClick={() => setCollapsed(!collapsed)}
        >
          <ChevronLeft className={cn("w-4 h-4 transition-transform", collapsed && "rotate-180")} />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="shrink-0 md:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <button
              key={item.href}
              onClick={() => handleNav(item.href)}
              className={cn("nav-link w-full", isActive && "active")}
            >
              <item.icon className="w-5 h-5 shrink-0" />
              {!collapsed && (
                <>
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.badge && (
                    <span className="px-1.5 py-0.5 rounded-full bg-destructive text-destructive-foreground text-xs font-medium">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        {!collapsed && (
          <div className="text-xs text-muted-foreground">
            <p>Plant Status: <span className="text-success">Operational</span></p>
            <p className="mt-1">Last sync: 2 min ago</p>
          </div>
        )}
      </div>
    </aside>
  );

  return (
    <>
      {/* Mobile trigger */}
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden fixed top-3 left-3 z-40 bg-card border border-border"
        onClick={() => setMobileOpen(true)}
      >
        <Menu className="w-5 h-5" />
      </Button>

      {/* Desktop */}
      <div className="hidden md:flex">{SidebarBody}</div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative">{SidebarBody}</div>
        </div>
      )}
    </>
  );
}
