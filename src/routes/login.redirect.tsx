import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { completeLogin } from '#/lib/login.server.ts';
import { redirect } from '@tanstack/router-core';

export const Route = createFileRoute('/login/redirect')({
  validateSearch: z.object({ code: z.string(), state: z.string() }),
  loaderDeps: ({ search: { code, state } }) => ({
    code,
    state,
  }),
  loader: async ({ deps: { code, state } }) => {
    await completeLogin({ code, state });

    throw redirect({ to: '/home' });
  },
  component: RouteComponent,
});

function RouteComponent() {
  const b = Route.useLoaderData();

  return <pre>{JSON.stringify(b, null, 2)}</pre>;
}
