import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');
const nextConfig: NextConfig = {
  images: {
    // 90 is used for screenshots, showcase visuals and logos so their small text stays crisp.
    qualities: [75, 90, 100],
  },
};

export default withNextIntl(nextConfig);
