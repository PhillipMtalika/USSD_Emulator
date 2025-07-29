/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/app/ussd', // Proxy this path
        destination: 'http://192.168.98.93/ussd/app/ussd_router.php', // To this backend
      },
    ];
  },
};

module.exports = nextConfig;
