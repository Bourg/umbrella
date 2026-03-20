import { createServerOnlyFn } from '@tanstack/react-start';
import type { RequestOpts } from '@oazapfts/runtime';
import { obtainCurrentUserAccessToken } from '#/lib/auth/login.server.ts';

interface BearerAuthOptions extends RequestOpts {
  accessToken?: string;
}

export const bearerAuth = createServerOnlyFn(
  async (opts: BearerAuthOptions = {}) => {
    const accessToken =
      'accessToken' in opts
        ? opts.accessToken
        : await obtainCurrentUserAccessToken();

    if (accessToken == null) {
      throw new Error('No access token available');
    }

    const originalHeaders = opts.headers || {};

    // If there is already authorization present, fail
    if (
      Object.keys(originalHeaders).some(
        (k) => k.toLowerCase() === 'authorization',
      )
    ) {
      throw new Error('Do not add bearer auth over existing authorization');
    }

    return {
      ...opts,
      headers: { ...originalHeaders, Authorization: `Bearer ${accessToken}` },
    };
  },
);
