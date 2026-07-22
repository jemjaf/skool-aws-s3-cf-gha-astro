// @ts-check
import { defineConfig } from 'astro/config';

// Static output for S3 / CloudFront hosting
export default defineConfig({
  output: 'static',
  site: 'https://popshop.example.com',
});
