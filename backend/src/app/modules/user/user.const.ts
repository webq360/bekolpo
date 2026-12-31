export const userRoles = [
  "customer",
  "seller",
  "vendor",
  "vendor-staff",
  "admin",
  "admin-staff",
  "super-admin",
];

export const possibleGenders = ["male", "female", "other"];

export const userStatus = ["active", "banned"];

export const userRole = {
  customer: "customer",
  seller: "seller",
  admin: "admin",
  "super-admin": "super-admin",
  vendor: "vendor",
} as const;
