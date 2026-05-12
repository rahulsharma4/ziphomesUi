/** Sidebar / hub links — single source for dashboard nav and public site menu. */

export function normalizeDashboardRole(role) {
  const r = String(role ?? "").trim().toLowerCase();
  return r === "admin" || r === "seller" || r === "user" ? r : "";
}

export const DASHBOARD_SIDEBAR_ITEMS = [
  { href: "/dashboard/profile", label: "My Profile", roles: ["user", "seller", "admin"] },
  { href: "/dashboard/saved", label: "Saved Properties", roles: ["user", "seller", "admin"] },
  { href: "/dashboard/notifications", label: "Notifications", roles: ["user", "seller", "admin"] },
  { href: "/dashboard/my-inquiries", label: "My Inquiries", roles: ["user", "seller", "admin"] },
  { href: "/dashboard/my-properties", label: "My Properties", roles: ["seller"] },
  { href: "/dashboard/inquiries", label: "Leads", roles: ["seller"] },
  { href: "/dashboard/saved-calculators", label: "Saved Calculations", roles: ["user", "seller", "admin"] },
  { href: "/dashboard/admin/properties", label: "Admin Properties", roles: ["admin"] },
  { href: "/dashboard/admin/inquiries", label: "Admin Inquiries", roles: ["admin"] },
  { href: "/dashboard/admin/agents", label: "Admin Agents", roles: ["admin"] },
  { href: "/dashboard/admin/new-launches", label: "Admin New Launches", roles: ["admin"] },
  { href: "/dashboard/admin/new-launch-inquiries", label: "Admin New Launch Enquiries", roles: ["admin"] },
  { href: "/dashboard/admin/news", label: "Admin News", roles: ["admin"] },
  { href: "/dashboard/admin/users", label: "Admin Users", roles: ["admin"] },
  { href: "/dashboard/admin/images", label: "Admin Images", roles: ["admin"] },
  { href: "/dashboard/admin/audit-logs", label: "Audit logs", roles: ["admin"] },
];

/**
 * Until role is resolved, show only universally-safe items (same behaviour as dashboard sidebar).
 */
export function filterDashboardSidebarItems(role) {
  const normalized = normalizeDashboardRole(role);
  if (!normalized) {
    return DASHBOARD_SIDEBAR_ITEMS.filter((x) => x.roles.includes("user"));
  }
  return DASHBOARD_SIDEBAR_ITEMS.filter((x) => x.roles.includes(normalized));
}
