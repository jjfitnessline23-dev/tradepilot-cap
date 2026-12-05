import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.jjfitnessline.tradepilot',
  appName: 'TradePilot',
  webDir: 'www',
  server: {
    // The native shell loads the live TradePilot web app.
    url: 'https://tradepilot-self-sigma.vercel.app',
    cleartext: false,
    // Keep the app's own host inside the shell. (Not *.vercel.app: that would let
    // any Vercel-hosted site load in the native shell.)
    allowNavigation: ['tradepilot-self-sigma.vercel.app'],
    // Bundled page shown when the site can't load (offline, DNS, server down).
    errorPath: 'offline.html',
  },
  ios: {
    contentInset: 'automatic',
  },
  android: {
    allowMixedContent: false,
  },
  // Tells the website it's running inside the native app.
  appendUserAgent: 'TradePilotApp',
};

export default config;
