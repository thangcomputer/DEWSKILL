/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: '/terms-of-service',
        destination: '/dieu-khoan',
        permanent: true,
      },
      {
        source: '/privacy-policy',
        destination: '/bao-mat',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

