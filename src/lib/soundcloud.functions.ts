import { createServerFn } from '@tanstack/react-start';
import { useAccessToken } from '#/lib/login.server.ts';
import { getMe } from '#/soundcloud.server.ts';
import { ok } from '@oazapfts/runtime';

// TODO capture this pattern
export const getMeFn = createServerFn({ method: 'GET' }).handler(async () => {
  const accessToken = await useAccessToken();
  if (accessToken == null) {
    throw new Error('Access token not found');
  }

  return await ok(
    getMe({
      headers: { Authorization: `Bearer ${accessToken}` },
    }),
  );
});
