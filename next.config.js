/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'standalone',
    eslint: {
        ignoreDuringBuilds: true,
    },
    typescript: {
        ignoreBuildErrors: true,
    },
    async redirects() {
        return [
            {
                source: '/:path*',
                has: [{ type: 'host', value: 'kopytrading.com' }],
                destination: 'https://www.kopytrading.com/:path*',
                permanent: true,
            },
            {
                source: '/bots/cmpo1aurf0001vhdgp94zvl4m',
                destination: '/bots',
                permanent: true,
            },
        ];
    },
    async headers() {
        const noIndexHeader = [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }];
        return [
            {
                source: '/(.*)',
                headers: [
                    { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
                    { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
                    {
                        key: 'Content-Security-Policy',
                        value: "default-src 'self' https:; script-src 'self' 'unsafe-inline' 'unsafe-eval' https:; style-src 'self' 'unsafe-inline' https:; img-src 'self' data: blob: https:; font-src 'self' data: https:; connect-src 'self' https: wss:; frame-src 'self' https:; object-src 'none'; base-uri 'self'; frame-ancestors 'self';"
                    },
                ],
            },
            { source: '/login', headers: noIndexHeader },
            { source: '/dashboard/:path*', headers: noIndexHeader },
            { source: '/admin/:path*', headers: noIndexHeader },
            { source: '/checkout/:path*', headers: noIndexHeader },
            { source: '/demo-vip', headers: noIndexHeader },
            { source: '/vip/:path*', headers: noIndexHeader },
            { source: '/download', headers: noIndexHeader },
            { source: '/lanzamiento', headers: noIndexHeader },
            { source: '/api/:path*', headers: noIndexHeader },
        ];
    },
};

module.exports = nextConfig;
