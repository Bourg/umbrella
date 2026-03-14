import { createFileRoute } from '@tanstack/react-router';
import { getMeFn } from '#/lib/soundcloud.functions.ts';

export const Route = createFileRoute('/_authenticated/dashboard')({
  component: RouteComponent,
  loader: async () => {
    const me = await getMeFn();
    return { me };
  },
});

function RouteComponent() {
  const { accessToken } = Route.useRouteContext();
  const { me } = Route.useLoaderData();

  return <pre>{JSON.stringify({ me, accessToken }, null, 2)}</pre>;
}
