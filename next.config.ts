import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    allowedDevOrigins: ["local-origin.dev", "*.local-origin.dev", "192.168.1.3"],
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "res.cloudinary.com",
            },
        ],
    },
};

export default nextConfig;
