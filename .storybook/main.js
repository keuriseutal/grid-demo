

import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type { import('@storybook/react-vite').StorybookConfig } */
const config = {
  "stories": [
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-onboarding"
  ],
  "framework": "@storybook/react-vite",
  
  async viteFinal(config) {
    // Stub out MSW modules to prevent build errors
    const mswStubPath = path.resolve(__dirname, 'msw-stub.js');
    
    config.resolve = config.resolve || {};
    config.resolve.alias = config.resolve.alias || {};
    
    config.resolve.alias['msw/browser'] = mswStubPath;
    config.resolve.alias['msw/core/http'] = mswStubPath;
    
    return config;
  }
};
export default config;