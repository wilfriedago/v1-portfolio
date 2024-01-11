/* eslint-disable import/no-extraneous-dependencies */
const million = require('million/compiler');
const { withContentlayer } = require('next-contentlayer');

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    dirs: ['.']
  },
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true
};

const millionConfig = {
  mute: true,
  auto: { rsc: true }
};

module.exports = million.next(withContentlayer(nextConfig), millionConfig);
