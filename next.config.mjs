/** @type {import('next').NextConfig} */
const nextConfig = process.env.STATIC_SITE === "1"
  ? { output: "export" }
  : {
      redirects: async () => [
        { source: "/", destination: "/home", permanent: true },
      ],
    };

export default nextConfig;
