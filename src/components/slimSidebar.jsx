import { sidebarConfig, footerItems } from "../config/sidebarConfig";
import { useAuth } from "../context/AuthContext";
import { SidebarNavigationSlim } from "@/components/application/app-navigation/sidebar-navigation/sidebar-slim";

export default function SidebarNavigationSlimDemo() {
  const { user } = useAuth();

  if (!user) return null; // or a loader

  console.log("Sidebar items for role:", user.role, items);

  const items = sidebarConfig[user.role] || [];

  return (
    <SidebarNavigationSlim
      items={items}
      footerItems={footerItems}
    />
  );
}