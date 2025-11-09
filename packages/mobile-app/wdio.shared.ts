import type { Options } from '@wdio/types';

export const shared: Partial<Options.Testrunner> = {
  framework: 'mocha',
  maxInstances: 1,
  logLevel: 'info',
  reporters: [
    'spec',
    ['allure', { outputDir: '../../reports/mobile-app/allure-results', addConsoleLogs: true }],
  ],
  mochaOpts: { ui: 'bdd', timeout: 240000 },
  autoCompileOpts: { tsNodeOpts: { transpileOnly: true } },
  beforeTest: async function () {},
  afterTest: async function (_test, _context, { passed }) {
    if (!passed) {
      const screenshot = await browser.takeScreenshot();
      await allure.addAttachment('screenshot', Buffer.from(screenshot, 'base64'), 'image/png');
    }
  },
};
export default shared;
