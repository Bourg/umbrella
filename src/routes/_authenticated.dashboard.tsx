import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_authenticated/dashboard')({
  component: RouteComponent,
});

function RouteComponent() {
  const { profile } = Route.useRouteContext();

  return <pre>{JSON.stringify({ profile }, null, 2)}</pre>;
}
