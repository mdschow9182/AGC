export const ROUTES = {
  home: "/",
  architecture: "/architecture",
  sensors: "/sensors",
  equipment: "/equipment",
  feedstock: "/feedstock",
  purification: "/purification",
  digestate: "/digestate",
  maintenance: "/maintenance",
  analytics: "/analytics",
  ai: "/ai",
  reports: "/reports",
  alerts: "/alerts",
  profile: "/profile",
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
