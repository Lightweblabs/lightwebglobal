export type AccountType = "Investor" | "Community Member" | "Partner";
export type AppStatus =
  | "Draft"
  | "Submitted"
  | "Under Review"
  | "Action Required"
  | "Approved"
  | "Rejected"
  | "Active"
  | "Suspended";
export const brand = {
  navy: "#061A35",
  deep: "#031126",
  blue: "#0875F9",
  sky: "#1E90FF",
};
export const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Community", to: "/community" },
  { label: "Investors", to: "/investors" },
  { label: "LIGAP", to: "/ligap" },
];
export const money = (amount: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
export const initialProfile = {
  fullName: "",
  email: "",
  phone: "",
  country: "Nigeria",
  city: "",
  occupation: "",
  company: "",
};
export const sidebarItems = [
  { label: "Dashboard", to: "/app/dashboard", icon: "LayoutDashboard" },
  { label: "My Profile", to: "/app/profile", icon: "UserRound" },
  {
    label: "My Investments",
    to: "/app/investments",
    icon: "ChartNoAxesCombined",
    investorOnly: true,
  },
  { label: "Community", to: "/app/community", icon: "UsersRound" },
  { label: "Documents", to: "/app/documents", icon: "Files" },
  { label: "Notifications", to: "/app/notifications", icon: "Bell" },
  { label: "LIGAP App", to: "/app/ligap", icon: "Globe2" },
  { label: "Settings", to: "/app/settings", icon: "Settings" },
];
export const adminItems = [
  { label: "Overview", to: "/admin", icon: "LayoutDashboard", permission: "dashboard.read" },
  { label: "Members", to: "/admin/members", icon: "UsersRound", permission: "members.read" },
  { label: "Applications", to: "/admin/applications", icon: "ClipboardCheck", permission: "applications.read" },
  { label: "Investment Records", to: "/admin/investments", icon: "ChartNoAxesCombined", permission: "investments.read" },
  { label: "Documents", to: "/admin/documents", icon: "Files", permission: "documents.read" },
  { label: "Reports", to: "/admin/reports", icon: "ChartColumn", permission: "reports.read" },
  { label: "Staff & Roles", to: "/admin/staff", icon: "ShieldCheck", permission: "staff.manage" },
  { label: "Audit Log", to: "/admin/audit", icon: "History", permission: "audit.read" },
  { label: "Settings", to: "/admin/settings", icon: "Settings", permission: "settings.manage" },
];
