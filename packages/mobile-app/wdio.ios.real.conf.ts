import type { Options } from '@wdio/types';
import 'dotenv/config';
import shared from './wdio.shared';

const required = ['IOS_UDID', 'IOS_APP_PATH', 'XCODE_ORG_ID'];
for (const key of required) {
  if (!process.env[key]) {
    console.warn(`[WARN] Missing ${key} in environment; please set it in packages/mobile-app/.env`);
  }
}

export const config: Options.Testrunner = {
  ...shared,
  runner: 'local',
  specs: ['./test/specs/**/*.ts'],
  services: [['appium', { command: 'appium', args: { address: '0.0.0.0', port: 4723 } }]],
  capabilities: [{
    platformName: 'iOS',
    'appium:automationName': 'XCUITest',
    'appium:udid': process.env.IOS_UDID,
    'appium:deviceName': 'iPhone',
    'appium:platformVersion': process.env.IOS_PLATFORM_VERSION || '18.0',
    'appium:app': process.env.IOS_APP_PATH,
    'appium:xcodeOrgId': process.env.XCODE_ORG_ID,
    'appium:xcodeSigningId': 'iPhone Developer',
    'appium:updatedWDABundleId': process.env.UPDATED_WDA_BUNDLEID || 'com.yourco.wda.runner',
    'appium:autoAcceptAlerts': true,
    'appium:wdaStartupRetries': 2,
    'appium:wdaLaunchTimeout': 120000
  }],
};
export default config;
