import { _android as android } from 'playwright';

export async function withAndroidChrome<T>(fn: (ctx: { page: any }) => Promise<T>) {
  const device = await android.connect(); // requires: `adb devices` shows a device
  try {
    const context = await device.launchBrowser(); // Chrome on the device
    const page = await context.newPage();
    return await fn({ page });
  } finally {
    await device.close();
  }
}
