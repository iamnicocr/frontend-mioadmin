import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    const backendUrl = process.env.BACKEND_URL || "http://13.59.51.80:3000/";
    return [
      {
        source: "/api/employees/:path*",
        destination: `${backendUrl}/employees/:path*`,
      },
      {
        source: "/api/routes/:path*",
        destination: `${backendUrl}/routes/:path*`,
      },
      {
        source: "/api/schedules/:path*",
        destination: `${backendUrl}/schedules/:path*`,
      },
      {
        source: "/api/stops/:path*",
        destination: `${backendUrl}/stops/:path*`,
      },
    ];
  },
};

export default nextConfig;