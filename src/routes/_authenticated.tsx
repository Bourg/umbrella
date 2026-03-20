import { createFileRoute } from '@tanstack/react-router';
import { getMe } from '#/generated/oazapfts/soundcloud.server.ts';
import { ok } from '@oazapfts/runtime';
import { createServerFn } from '@tanstack/react-start';
import { bearerAuth } from '#/lib/auth.server.ts';

const getMeFn = createServerFn({ method: 'GET' }).handler(async () => {
  return await ok(getMe(await bearerAuth()));
});
export const Route = createFileRoute('/_authenticated')({
  beforeLoad: async () => {
    const profile = await getMeFn();

    return { profile };
  },
});
