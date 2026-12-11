declare module "react/jsx-runtime";
declare module "pg";
declare module "express";
declare module "cors";

declare const process: {
  env: Record<string, string | undefined>;
};
