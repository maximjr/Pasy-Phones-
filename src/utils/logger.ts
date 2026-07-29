import { env } from '../config/env';

export const logger = {
  info: (message: string, meta?: any) => {
    if (env.IS_DEVELOPMENT) {
      console.log(`[INFO] ${message}`, meta || '');
    }
  },
  debug: (message: string, meta?: any) => {
    if (env.IS_DEVELOPMENT) {
      console.debug(`[DEBUG] ${message}`, meta || '');
    }
  },
  warn: (message: string, meta?: any) => {
    console.warn(`[WARN] ${message}`, meta || '');
  },
  error: (message: string, error?: any) => {
    console.error(`[ERROR] ${message}`, error || '');
    // In production, this would send to Sentry, DataDog, etc.
  }
};
