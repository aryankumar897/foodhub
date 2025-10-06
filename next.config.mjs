import config from "./config.js";

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  env: {
    DB_URI: config.DB_URI,
    API: config.API,

    NEXTAUTH_SECRET: config.NEXTAUTH_SECRET,

    GOOGLE_CLIENT_ID: config.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: config.GOOGLE_CLIENT_SECRET,

    CLOUDINARY_CLOUD_NAME: config.CLOUDINARY_CLOUD_NAME,
    CLOUDINARY_API_KEY: config.CLOUDINARY_API_KEY,
    CLOUDINARY_API_SECRET: config.CLOUDINARY_API_SECRET,
    GOOGLE_API_KEY: config.GOOGLE_API_KEY,

    RAZORPAY_KEY_ID: config.RAZORPAY_KEY_ID,
    RAZORPAY_KEY_SECRET: config.RAZORPAY_KEY_SECRET,

    APP_ID: config.APP_ID,
    KEY: config.KEY,
    SECRET: config.SECRET,
    CLUSTER: config.CLUSTER,
  },
};

export default nextConfig;
