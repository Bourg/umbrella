import { z } from 'zod';

export const settings = z
  .object({
    authorizeUrl: z.string(),
    tokenUrl: z.string(),
    redirectUri: z.string(),
    clientId: z.string(),
    clientSecret: z.string(),
    codeChallengeBytes: z.number(),
  })
  .parse({
    authorizeUrl: process.env.SOUNDCLOUD_AUTHORIZE_URL,
    tokenUrl: process.env.SOUNDCLOUD_TOKEN_URL,
    redirectUri: process.env.SOUNDCLOUD_REDIRECT_URI,
    clientId: process.env.SOUNDCLOUD_CLIENT_ID,
    clientSecret: process.env.SOUNDCLOUD_CLIENT_SECRET,
    codeChallengeBytes: 32,
  });
