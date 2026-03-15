import { createFileRoute, notFound } from '@tanstack/react-router';
import { createServerFn } from '@tanstack/react-start';
import { getUsers, getUsersByUserUrnTracks } from '#/soundcloud.server.ts';
import { bearerAuth } from '#/lib/auth.server.ts';
import { ok } from '@oazapfts/runtime';
import { z } from 'zod';

const loaderFn = createServerFn({ method: 'GET' })
  .inputValidator(z.object({ permalink: z.string() }))
  .handler(async ({ data: { permalink } }) => {
    const auth = await bearerAuth();

    const userResponse = await ok(
      getUsers({ q: permalink, limit: 10, linkedPartitioning: true }, auth),
    );

    const user = userResponse.collection?.filter(
      (u) => u != null && u.permalink === permalink,
    )[0];
    const urn = user?.urn;

    if (user == null || urn == null) {
      throw notFound();
    }

    const tracksResponse = await ok(
      getUsersByUserUrnTracks(
        { userUrn: urn, limit: 20, linkedPartitioning: true },
        auth,
      ),
    );
    if (!('collection' in tracksResponse)) {
      throw new Error('Bad response');
    }
    const tracks = tracksResponse.collection ?? [];

    return {
      user: {
        urn: user.urn,
        username: user.username,
        permalink: user.permalink,
        description: user.description,
      },
      tracks: tracks.map((track) => ({
        urn: track.urn,
        title: track.title,
        description: track.description,
        artworkUrl: track.artwork_url,
        waveformUrl: track.waveform_url,
        permalinkUrl: track.permalink_url,
      })),
    };
  });

export const Route = createFileRoute('/_authenticated/dashboard')({
  component: RouteComponent,
  loader: async () => loaderFn({ data: { permalink: 'djz-boston-2' } }),
});

function RouteComponent() {
  const { profile } = Route.useRouteContext();
  const loaderData = Route.useLoaderData();

  return (
    <main>
      <pre>{JSON.stringify({ profile, ...loaderData }, null, 2)}</pre>
    </main>
  );
}
