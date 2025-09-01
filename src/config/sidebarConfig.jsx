import {
  HomeLine,
  BarChartSquare02,
  Truck01,
  Users01,
  Settings01,
  LifeBuoy01,
  User01,
  Package,
  NotificationBox,
  LineChartUp03,
  CheckDone01,
  ClockFastForward,
  UsersPlus,
} from "@untitledui/icons";

//Adimins have full system access
const adminItems = [
  { label: "Home", href: "/", icon: HomeLine },

  {
    label: "Dashboard",
    href: "/dashboard",
    icon: BarChartSquare02,
    items: [
      { label: "Overview", href: "/dashboard/overview", icon: LineChartUp03 },
      {
        label: "Notifications",
        href: "/dashboard/notifications",
        icon: NotificationBox,
      },
      { label: "Reports", href: "/dashboard/reports", icon: Package },
    ],
  },
  {
    label: "Fleet",
    href: "/fleet",
    icon: Truck01,
    items: [
      { label: "All Vehicles", href: "/fleet/vehicles", icon: Truck01 },
      {
        label: "Assign Loctions",
        href: "/fleet/assignlocations",
        icon: CheckDone01,
      },
      {
        label: "Maintenance",
        href: "/fleet/maintenance",
        icon: ClockFastForward,
      },
    ],
  },
  {
    label: "Users",
    href: "/users",
    icon: Users01,
    items: [
      { label: "Drivers", href: "/users/drivers", icon: User01 },
      { label: "Managers", href: "/users/managers", icon: UsersPlus },
    ],
  },
];

// Manager focuses on reports, assignments, and fleet
const managerItems = [
  { label: "Home", href: "/", icon: HomeLine },
  { label: "Notifications", href: "/dashboard/notifications", icon: NotificationBox },
  {
    label: "Fleet",
    href: "/fleet",
    icon: Truck01,
    items: [
      { label: "Assign Loctions", href: "/fleet/assignlocations", icon: CheckDone01 },
      { label: "Maintenance", href: "/fleet/maintenance", icon: ClockFastForward,},
    ],
  },
  { label: "Reports", href: "/reports", icon: BarChartSquare02},
  { label: "Drivers", href: "/drivers", icon: Users01},

];

//Driver just sees their trips, assignments, and profile
const driverItems = [
  { label: "Home", href: "/", icon: HomeLine },
  { label: "My Trips", href: "/driver/trips", icon: Truck01 },
  { label: "Assignments", href: "/driver/assignments", icon: CheckDone01 },
  { label: "Profile", href: "/driver/profile", icon: User01 },
];

export const sidebarConfig = {
  admin: adminItems,
  manager: managerItems,
  driver: driverItems,
};

export const footerItems = [
  { label: "Support", href: "/support", icon: LifeBuoy01 },
  { label: "Settings", href: "/settings", icon: Settings01 },
];