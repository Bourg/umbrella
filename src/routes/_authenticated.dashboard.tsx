import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_authenticated/dashboard')({
  component: RouteComponent,
});

function RouteComponent() {
  const { accessToken } = Route.useRouteContext();

  return <pre>{JSON.stringify({ accessToken }, null, 2)}</pre>;
}
