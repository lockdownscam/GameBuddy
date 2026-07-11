import { LayoutDashboard, Users, UserRound, Settings } from "lucide-react";
export const sidebarLinks = [
  { label: "Overview", to: "/dashboard", icon: LayoutDashboard },
  { label: "Find teammates", to: "/games", icon: Users },
  { label: "My profile", to: "/profile", icon: UserRound },
  { label: "Settings", to: "/settings", icon: Settings },
];
