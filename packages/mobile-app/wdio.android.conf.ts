import type { Options } from '@wdio/types';
import shared from './wdio.shared';

export const config: Options.Testrunner = {
  ...shared,
  runner: 'local',
  specs: ['./test/specs/**/*.ts'],
  services: [['appium', { command: 'appium', args: { address: '0.0.0.0', port: 4723 } }]],
  capabilities: [{
    platformName: 'Android',
    'appium:deviceName': 'Android Emulator',
    'appium:platformVersion': '14',
    'appium:automationName': 'UiAutomator2',
    'appium:app': process.env.ANDROID_APP_PATH || '/path/to/app.apk',
    'appium:autoGrantPermissions': true
  }],
};
export default config;
