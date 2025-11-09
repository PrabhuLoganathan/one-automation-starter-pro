import type { Options } from '@wdio/types';
import 'dotenv/config';
import shared from './wdio.shared';

export const config: Options.Testrunner = {
  ...shared,
  runner: 'local',
  specs: ['./test/specs/**/*.ts'],
  services: [['appium', { command: 'appium', args: { address: '0.0.0.0', port: 4723 } }]],
  capabilities: [{
    platformName: 'iOS',
    'appium:platformVersion': process.env.IOS_PLATFORM_VERSION || '18.0',
    'appium:deviceName': 'iPhone 15',
    'appium:automationName': 'XCUITest',
    'appium:app': process.env.IOS_APP_PATH || '/path/to/YourApp-iphonesimulator.app',
    'appium:autoAcceptAlerts': true
  }],
};
export default config;
