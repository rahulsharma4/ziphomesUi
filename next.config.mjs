import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // Used when running `npm run dev:turbo`. Default `npm run dev` uses webpack (--webpack)
  // to avoid Turbopack panics ("Next.js package not found" / get_next_server_import_map).
  turbopack: {
    root: __dirname,
    resolveAlias: {
      next: path.join(__dirname, "node_modules", "next"),
      tailwindcss: path.join(__dirname, "node_modules", "tailwindcss"),
      "@tailwindcss/postcss": path.join(
        __dirname,
        "node_modules",
        "@tailwindcss",
        "postcss",
      ),
    },
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "6001",
        pathname: "/uploads/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "6001",
        pathname: "/uploads/**",
      },
    ],
  },
};

export default nextConfig;
