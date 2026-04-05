import type { NextConfig } from "next";
import { hostname } from "os";

const nextConfig: NextConfig = {
  /* config options here */
  images:{
    remotePatterns:[{
      hostname:"lh3.googleusercontent.com",
    },
  {
    hostname:"res.cloudinary.com"
  }],
  },
  reactCompiler: true,
};

export default nextConfig;
