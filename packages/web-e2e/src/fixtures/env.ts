import { z } from 'zod';

export const EnvSchema = z.object({
  BASE_URL: z.string().url().default('https://playwright.dev')
});

export type Env = z.infer<typeof EnvSchema>;

export function loadEnv(): Env {
  const parsed = EnvSchema.safeParse(process.env);
  if (!parsed.success) {
    const issues = parsed.error.issues.map(i => `${i.path.join('.')}: ${i.message}`).join('\n');
    throw new Error('Env validation failed:\n' + issues);
  }
  return parsed.data;
}
