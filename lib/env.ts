export const isProduction = process.env.NODE_ENV === "production";
export const isVercel = process.env.VERCEL === "1";
export const allowCatalogWrites = !isProduction && !isVercel;
