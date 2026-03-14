import { createFileRoute } from '@tanstack/react-router';
import { redirect } from '@tanstack/router-core';
import { useAccessTokenFn } from '#/lib/login.functions.ts';

export const Route = createFileRoute('/_authenticated')({
  beforeLoad: async () => {
    const accessToken = await useAccessTokenFn();
    if (accessToken == null) {
      throw redirect({ to: '/' });
    }

    return { accessToken };
  },
});
