/**
 * SoundCloud Public API Specification
 * 1.0.0
 * DO NOT MODIFY - This file has been generated using oazapfts.
 * See https://www.npmjs.com/package/oazapfts
 */
import * as Oazapfts from '@oazapfts/runtime';
import * as QS from '@oazapfts/runtime/query';

export const defaults: Oazapfts.Defaults<Oazapfts.CustomHeaders> = {
  headers: {},
  baseUrl: 'https://api.soundcloud.com',
};
const oazapfts = Oazapfts.runtime(defaults);
export const servers = {
  server1: 'https://api.soundcloud.com',
};
export type Me = {
  /** URL to a JPEG image. */
  avatar_url?: string;
  /** city. */
  city?: string;
  /** comments count. From now on, the field always has a `0` value. */
  comments_count?: number;
  /** country. */
  country?: string;
  /** created at date */
  created_at?: string;
  /** description. */
  description?: string;
  /** discogs name. */
  discogs_name?: string;
  /** first name. */
  first_name?: string;
  /** number of followers. */
  followers_count?: number;
  /** number of followed users. */
  followings_count?: number;
  /** first and last name. */
  full_name?: string;
  /** unique identifier */
  urn?: string;
  /** kind of resource. */
  kind?: string;
  /** last modified timestamp. */
  last_modified?: string;
  /** last name. */
  last_name?: string;
  /** likes count. */
  likes_count?: number;
  /** locale. */
  locale?: string | null;
  /** online. */
  online?: boolean;
  /** permalink of the resource. */
  permalink?: string;
  /** URL to the SoundCloud.com page. */
  permalink_url?: string;
  /** subscription plan of the user. */
  plan?: string;
  /** number of public playlists. */
  playlist_count?: number;
  /** boolean if email is confirmed. */
  primary_email_confirmed?: boolean;
  /** number of private playlists. */
  private_playlists_count?: number;
  /** number of private tracks. */
  private_tracks_count?: number;
  /** number of favorited public tracks */
  public_favorites_count?: number;
  /** user's upload quota */
  quota?: {
    /** unlimited upload quota. */
    unlimited_upload_quota?: boolean;
    /** upload seconds used. */
    upload_seconds_used?: number;
    /** upload seconds left. */
    upload_seconds_left?: number | null;
  };
  /** number of reposts from user */
  reposts_count?: number;
  /** a list subscriptions associated with the user */
  subscriptions?: {
    /** product */
    product?: {
      /** subscription id instance. */
      id?: string;
      /** subscription name instance. */
      name?: string;
    };
    /** if the subscription is recurring or not */
    recurring?: boolean;
  }[];
  /** number of public tracks. */
  track_count?: number;
  /** upload seconds left. */
  upload_seconds_left?: number | null;
  /** API resource URL. */
  uri?: string;
  /** username */
  username?: string;
  /** a URL to the website. */
  website?: string;
  /** a custom title for the website. */
  website_title?: string;
};
export type Error = {
  code?: number;
  message?: string;
  link?: string;
  error?: string | null;
  errors?: string[];
  status?: string;
};
export type User = {
  /** URL to a JPEG image */
  avatar_url?: string;
  /** city */
  city?: string;
  /** country */
  country?: string;
  /** description */
  description?: string;
  /** discogs name */
  discogs_name?: string;
  /** first name */
  first_name?: string;
  /** number of followers */
  followers_count?: number;
  /** number of followed users */
  followings_count?: number;
  /** first and last name */
  full_name?: string;
  /** unique identifier */
  urn?: string;
  /** kind of resource */
  kind?: string;
  /** profile creation datetime */
  created_at?: string;
  /** last modified datetime */
  last_modified?: string;
  /** last name */
  last_name?: string;
  /** permalink of the resource */
  permalink?: string;
  /** URL to the SoundCloud.com page */
  permalink_url?: string;
  /** subscription plan of the user */
  plan?: string;
  /** number of public playlists */
  playlist_count?: number;
  /** number of favorited public tracks */
  public_favorites_count?: number;
  /** number of reposts from user */
  reposts_count?: number;
  /** number of public tracks */
  track_count?: number;
  /** API resource URL */
  uri?: string;
  /** username */
  username?: string;
  /** a URL to the website */
  website?: string;
  /** a custom title for the website */
  website_title?: string;
  /** a list subscriptions associated with the user */
  subscriptions?: {
    /** product */
    product?: {
      /** subscription id instance. */
      id?: string;
      /** subscription name instance. */
      name?: string;
    };
    /** if the subscription is recurring or not */
    recurring?: boolean;
  }[];
} | null;
export type Track = {
  /** Track title. */
  title?: string;
  /** URL to a JPEG image. */
  artwork_url?: string;
  /** Tempo. */
  bpm?: number;
  /** Number of comments. */
  comment_count?: number;
  /** Is commentable. */
  commentable?: boolean;
  /** Created timestamp. */
  created_at?: string;
  /** Track description. */
  description?: string;
  /** NUmber of downloads. */
  download_count?: number;
  /** Is downloadable. */
  downloadable?: string;
  /** Track duration. */
  duration?: number;
  /** Embeddable by. */
  embeddable_by?: string;
  /** Number of favoritings. */
  favoritings_count?: number;
  /** Genre */
  genre?: string;
  /** Track identifier. */
  urn?: string;
  /** ISRC code. */
  isrc?: string;
  /** Key signature. */
  key_signature?: string;
  /** Type of object (track). */
  kind?: string;
  /** Label user name. */
  label_name?: string;
  /** License */
  license?: string;
  /** Optional artist name, when different from user. */
  metadata_artist?: string;
  /** Permalink URL. */
  permalink_url?: string;
  /** Number of plays. */
  playback_count?: number;
  /** Purchase title. */
  purchase_title?: string;
  /** Purchase URL. */
  purchase_url?: string;
  /** Release. */
  release?: string;
  /** Day of release. */
  release_day?: number;
  /** Month of release. */
  release_month?: number;
  /** Year of release. */
  release_year?: number;
  /** Type of sharing (public/private). */
  sharing?: string;
  /** URL to stream (preview only) */
  stream_url?: string;
  /** Is streamable. */
  streamable?: boolean;
  /** Tags. */
  tag_list?: string;
  /** Track URI. */
  uri?: string;
  user?: User & any;
  /** Is user's favourite. It is only set when fetching search results or single track, otherwise it is false. */
  user_favorite?: boolean;
  /** Number of plays by a user. */
  user_playback_count?: number;
  /** Waveform URL. */
  waveform_url?: string;
  /** List of countries where track is available. */
  available_country_codes?: string;
  /** Level of access the user (logged in or anonymous) has to the track.
   * `playable` - user is allowed to listen to a full track.
   * `preview` - user is allowed to preview a track, meaning a snippet is available
   * `blocked` - user can only see the metadata of a track, no streaming is possible
   */
  access?: ('playable' | 'preview' | 'blocked') | null;
  /** URL to download a track. */
  download_url?: string;
  /** Number of reposts. */
  reposts_count?: number;
  /** Secret URL. */
  secret_uri?: string;
};
export type Playlist = {
  /** Playlist title. */
  title?: string;
  /** Playlist identifier. */
  urn?: string;
  /** Type of Soundcloud object (playlist). */
  kind?: string;
  /** URL to a JPEG image. */
  artwork_url?: string;
  /** Created timestamp. */
  created_at?: string;
  /** Playlist description. */
  description?: string;
  /** is downloadable. */
  downloadable?: boolean;
  /** Playlist duration. */
  duration?: number;
  /** European Article Number. */
  ean?: string;
  /** Embeddable by. */
  embeddable_by?: string;
  /** Playlist genre. */
  genre?: string;
  /** Label user identifier. */
  label_id?: number;
  /** Label name. */
  label_name?: string;
  /** Last modified timestamp. */
  last_modified?: string;
  /** License. */
  license?: string;
  /** Playlist permalink. */
  permalink?: string;
  /** Playlist permalink URL. */
  permalink_url?: string;
  /** Type of playlist. */
  playlist_type?: string;
  /** Purchase title. */
  purchase_title?: string;
  /** Purchase URL. */
  purchase_url?: string;
  /** Release. */
  release?: string;
  /** Day of release. */
  release_day?: number;
  /** Month of release. */
  release_month?: number;
  /** Year of release. */
  release_year?: number;
  /** Type of sharing (private/public). */
  sharing?: string;
  /** Is streamable. */
  streamable?: boolean;
  /** Tags. */
  tag_list?: string;
  /** Count of tracks. */
  track_count?: number;
  /** List of tracks. */
  tracks?: Track[];
  /** Playlist type. */
  type?: string;
  /** Playlist URI. */
  uri?: string;
  user?: User;
  /** User identifier. */
  user_urn?: string;
  /** Count of playlist likes. */
  likes_count?: number;
  label?: (object | null) & User;
  /** tracks URI. */
  tracks_uri?: string | null;
  /** Tags. */
  tags?: string | null;
};
export type Activities = {
  collection?: {
    /** Type of activity (track). */
    type?: string;
    /** Created timestamp. */
    created_at?: string;
    /** Origin. */
    origin?: Track | Playlist;
  }[];
  next_href?: string;
  future_href?: string;
};
export type Tracks = {
  collection?: Track[];
  next_href?: string;
};
export type TracksList = Track[];
export type Playlists = {
  collection?: Playlist[];
  next_href?: string;
};
export type PlaylistsArray = Playlist[];
export type Users = {
  collection?: User[];
  next_href?: string;
};
export type TrackDataRequest = {
  'track[title]'?: string;
  'track[asset_data]'?: Blob;
  'track[permalink]'?: string;
  'track[sharing]'?: 'public' | 'private';
  /** who can embed this track "all", "me", or "none" */
  'track[embeddable_by]'?: 'all' | 'me' | 'none';
  'track[purchase_url]'?: string;
  'track[description]'?: string;
  'track[genre]'?: string;
  /** The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages. */
  'track[tag_list]'?: string;
  'track[label_name]'?: string;
  'track[release]'?: string;
  /** string, formatted as yyyy-mm-dd, representing release date */
  'track[release_date]'?: string;
  'track[streamable]'?: boolean;
  'track[downloadable]'?: boolean;
  /** Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa */
  'track[license]'?:
    | 'no-rights-reserved'
    | 'all-rights-reserved'
    | 'cc-by'
    | 'cc-by-nc'
    | 'cc-by-nd'
    | 'cc-by-sa'
    | 'cc-by-nc-nd'
    | 'cc-by-nc-sa';
  'track[commentable]'?: boolean;
  'track[isrc]'?: string;
  'track[artwork_data]'?: Blob;
};
export type CreateUpdatePlaylistRequest = {
  playlist?: {
    /** Title of the playlist */
    title?: string;
    /** Description of the playlist */
    description?: string;
    /** public or private */
    sharing?: 'public' | 'private';
    /** List of tracks to add to playlist */
    tracks?: {
      /** SoundCloud track urn */
      urn: string;
    }[];
    artwork_data?: Blob;
    /** The European Article Number */
    ean?: string;
    /** Playlist's genre */
    genre?: string;
    /** Label name */
    label_name?: string;
    /** License number */
    license?: string;
    /** Playlist's permalink */
    permalink?: string;
    /** Full permalink URL */
    permalink_url?: string;
    /** Purchase title */
    purchase_title?: string;
    /** Purchase URL */
    purchase_url?: string;
    /** Playlist's release */
    release?: string;
    /** Release date */
    release_date?: string;
    /** Playlist or album type */
    set_type?: 'album' | 'playlist';
    /** A comma-separated list of tags */
    tag_list?: string;
  };
};
export type TrackMetadataRequest = {
  track?: {
    title?: string;
    permalink?: string;
    sharing?: 'public' | 'private';
    /** who can embed this track "all", "me", or "none" */
    embeddable_by?: 'all' | 'me' | 'none';
    purchase_url?: string;
    description?: string;
    genre?: string;
    /** The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages. */
    tag_list?: string;
    label_name?: string;
    release?: string;
    /** string, formatted as yyyy-mm-dd, representing release date */
    release_date?: string;
    streamable?: boolean;
    downloadable?: boolean;
    /** Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa */
    license?:
      | 'no-rights-reserved'
      | 'all-rights-reserved'
      | 'cc-by'
      | 'cc-by-nc'
      | 'cc-by-nd'
      | 'cc-by-sa'
      | 'cc-by-nc-nd'
      | 'cc-by-nc-sa';
    commentable?: boolean;
    isrc?: string;
  };
};
export type Found = {
  /** Status code. */
  status?: string;
  /** Location URL of the resource. */
  location?: string;
};
export type Streams = {
  hls_aac_160_url?: string;
  http_mp3_128_url?: string;
  hls_mp3_128_url?: string;
  preview_mp3_128_url?: string;
};
export type Comment = {
  /** Comment body. */
  body?: string;
  /** Created timestamp. */
  created_at?: string;
  /** Identifier. */
  urn?: string;
  /** Kind (comment). */
  kind?: string;
  /** User's identifier. */
  user_urn?: string;
  /** Timestamp. */
  timestamp?: string;
  /** Track's identifier. */
  track_urn?: string;
  /** Comment's URL. */
  uri?: string;
  /** SoundCloud User object */
  user?: {
    /** unique identifier */
    urn?: string;
    /** kind of resource. */
    kind?: string;
    /** permalink of the resource. */
    permalink?: string;
    /** username */
    username?: string;
    /** last modified timestamp. */
    last_modified?: string;
    /** API resource URL. */
    uri?: string;
    /** URL to the SoundCloud.com page. */
    permalink_url?: string;
    /** URL to a JPEG image. */
    avatar_url?: string;
    /** number of followers. */
    followers_count?: number;
    /** number of followed users. */
    followings_count?: number;
    /** number of reposts from user */
    reposts_count?: number;
  };
};
export type Comments = {
  collection?: Comment[];
  next_href?: string | null;
};
export type TooManyRequests = Error & {
  spam_warning_urn?: string;
};
export type WebProfiles = {
  /** Timestamp of when the link was added to the profile. */
  created_at?: string;
  /** Id */
  urn?: string;
  /** Kind */
  kind?: string;
  /** Service or platform */
  service?: string;
  /** Link's title */
  title?: string;
  /** URL of the external link */
  url?: string;
  /** Username extracted from the external link */
  username?: string;
}[];
/**
 * Returns the authenticated user’s information.
 */
export function getMe(opts?: Oazapfts.RequestOpts) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Me;
      }
    | {
        status: 401;
        data: Error;
      }
  >('/me', {
    ...opts,
  });
}
/**
 * Returns the authenticated user's feed
 */
export function getMeActivities(
  {
    access,
    limit,
  }: {
    access?: ('playable' | 'preview' | 'blocked')[];
    limit?: number;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Activities;
      }
    | {
        status: 401;
        data: Error;
      }
  >(
    `/me/activities${QS.query(
      QS.form({
        access,
      }),
      QS.explode({
        limit,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns the authenticated user's feed
 */
export function getMeActivitiesAllOwn(
  {
    access,
    limit,
  }: {
    access?: ('playable' | 'preview' | 'blocked')[];
    limit?: number;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Activities;
      }
    | {
        status: 401;
        data: Error;
      }
  >(
    `/me/activities/all/own${QS.query(
      QS.form({
        access,
      }),
      QS.explode({
        limit,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns the authenticated user's recent track related feed.
 */
export function getMeActivitiesTracks(
  {
    access,
    limit,
  }: {
    access?: ('playable' | 'preview' | 'blocked')[];
    limit?: number;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Activities;
      }
    | {
        status: 401;
        data: Error;
      }
  >(
    `/me/activities/tracks${QS.query(
      QS.form({
        access,
      }),
      QS.explode({
        limit,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns the authenticated user's feed.
 */
export function getMeFeed(
  {
    access,
    limit,
  }: {
    access?: ('playable' | 'preview' | 'blocked')[];
    limit?: number;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Activities;
      }
    | {
        status: 401;
        data: Error;
      }
  >(
    `/me/feed${QS.query(
      QS.form({
        access,
      }),
      QS.explode({
        limit,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns the authenticated user's recent track related feed.
 */
export function getMeFeedTracks(
  {
    access,
    limit,
  }: {
    access?: ('playable' | 'preview' | 'blocked')[];
    limit?: number;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Activities;
      }
    | {
        status: 401;
        data: Error;
      }
  >(
    `/me/feed/tracks${QS.query(
      QS.form({
        access,
      }),
      QS.explode({
        limit,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns a list of favorited or liked tracks of the authenticated user.
 */
export function getMeLikesTracks(
  {
    limit,
    access,
    linkedPartitioning,
  }: {
    limit?: number;
    access?: ('playable' | 'preview' | 'blocked')[];
    linkedPartitioning?: boolean;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Tracks | TracksList;
      }
    | {
        status: 401;
        data: Error;
      }
  >(
    `/me/likes/tracks${QS.query(
      QS.explode({
        limit,
        linked_partitioning: linkedPartitioning,
      }),
      QS.form({
        access,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns a list of favorited or liked playlists of the authenticated user.
 */
export function getMeLikesPlaylists(
  {
    limit,
    linkedPartitioning,
  }: {
    limit?: number;
    linkedPartitioning?: boolean;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Playlists | PlaylistsArray;
      }
    | {
        status: 401;
        data: Error;
      }
  >(
    `/me/likes/playlists${QS.query(
      QS.explode({
        limit,
        linked_partitioning: linkedPartitioning,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns a list of users who are followed by the authenticated user.
 */
export function getMeFollowings(
  {
    limit,
    offset,
  }: {
    limit?: number;
    offset?: number;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Users;
      }
    | {
        status: 401;
        data: Error;
      }
  >(
    `/me/followings${QS.query(
      QS.explode({
        limit,
        offset,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns a list of recent tracks from users followed by the authenticated user.
 */
export function getMeFollowingsTracks(
  {
    access,
    limit,
    offset,
  }: {
    access?: ('playable' | 'preview' | 'blocked')[];
    limit?: number;
    offset?: number;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: TracksList;
      }
    | {
        status: 401;
        data: Error;
      }
  >(
    `/me/followings/tracks${QS.query(
      QS.form({
        access,
      }),
      QS.explode({
        limit,
        offset,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns a user who is followed by the authenticated user. (use /users/{user_urn} instead, to fetch the user details)
 */
export function getMeFollowingsByUserUrn(
  {
    userUrn,
  }: {
    userUrn: string;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: User;
      }
    | {
        status: 401;
        data: Error;
      }
    | {
        status: 404;
        data: Error;
      }
  >(`/me/followings/${encodeURIComponent(userUrn)}`, {
    ...opts,
  });
}
/**
 * Follows a user.
 */
export function putMeFollowingsByUserUrn(
  {
    userUrn,
  }: {
    userUrn: string;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Blob;
      }
    | {
        status: 201;
        data: User;
      }
    | {
        status: 401;
        data: Error;
      }
    | {
        status: 404;
        data: Error;
      }
  >(`/me/followings/${encodeURIComponent(userUrn)}`, {
    ...opts,
    method: 'PUT',
  });
}
/**
 * Deletes a user who is followed by the authenticated user.
 */
export function deleteMeFollowingsByUserUrn(
  {
    userUrn,
  }: {
    userUrn: string;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Blob;
      }
    | {
        status: 401;
        data: Error;
      }
    | {
        status: 404;
        data: Error;
      }
    | {
        status: 422;
        data: Error;
      }
  >(`/me/followings/${encodeURIComponent(userUrn)}`, {
    ...opts,
    method: 'DELETE',
  });
}
/**
 * Returns a list of users who are following the authenticated user.
 */
export function getMeFollowers(
  {
    limit,
  }: {
    limit?: number;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Users;
      }
    | {
        status: 401;
        data: Error;
      }
  >(
    `/me/followers${QS.query(
      QS.explode({
        limit,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns a user who is following the authenticated user. (use /users/{user_urn} instead, to fetch the user details)
 */
export function getMeFollowersByFollowerUrn(
  {
    followerUrn,
  }: {
    followerUrn: string;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: User;
      }
    | {
        status: 401;
        data: Error;
      }
  >(`/me/followers/${encodeURIComponent(followerUrn)}`, {
    ...opts,
  });
}
/**
 * Returns user’s playlists (sets).
 */
export function getMePlaylists(
  {
    showTracks,
    linkedPartitioning,
    limit,
  }: {
    showTracks?: boolean;
    linkedPartitioning?: boolean;
    limit?: number;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Playlists | PlaylistsArray;
      }
    | {
        status: 401;
        data: Error;
      }
    | {
        status: 404;
        data: Error;
      }
  >(
    `/me/playlists${QS.query(
      QS.explode({
        show_tracks: showTracks,
        linked_partitioning: linkedPartitioning,
        limit,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns a list of user's tracks.
 */
export function getMeTracks(
  {
    limit,
    linkedPartitioning,
  }: {
    limit?: number;
    linkedPartitioning?: boolean;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Tracks | TracksList;
      }
    | {
        status: 401;
        data: Error;
      }
  >(
    `/me/tracks${QS.query(
      QS.explode({
        limit,
        linked_partitioning: linkedPartitioning,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Performs a track search based on a query
 */
export function getTracks(
  {
    q,
    ids,
    urns,
    genres,
    tags,
    bpm,
    duration,
    createdAt,
    access,
    limit,
    offset,
    linkedPartitioning,
  }: {
    q?: string;
    ids?: string;
    urns?: string;
    genres?: string;
    tags?: string;
    bpm?: {
      /** Return tracks with at least this bpm value */
      from?: number;
      /** Return tracks with at most this bpm value */
      to?: number;
    };
    duration?: {
      /** Return tracks with at least this duration value */
      from?: number;
      /** Return tracks with at most this duration value */
      to?: number;
    };
    createdAt?: {
      /** (yyyy-mm-dd hh:mm:ss) return tracks created at this date or later */
      from?: string;
      /** (yyyy-mm-dd hh:mm:ss) return tracks created at this date or earlier */
      to?: string;
    };
    access?: ('playable' | 'preview' | 'blocked')[];
    limit?: number;
    offset?: number;
    linkedPartitioning?: boolean;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Tracks | TracksList;
      }
    | {
        status: 400;
        data: Error;
      }
    | {
        status: 401;
        data: Error;
      }
    | {
        status: 500;
      }
  >(
    `/tracks${QS.query(
      QS.explode({
        q,
        ids,
        urns,
        genres,
        tags,
        limit,
        offset,
        linked_partitioning: linkedPartitioning,
      }),
      QS.deep({
        bpm,
        duration,
        created_at: createdAt,
      }),
      QS.form({
        access,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Uploads a new track.
 */
export function postTracks(
  {
    body,
  }: {
    body?: TrackDataRequest & any;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 201;
        data: Track;
      }
    | {
        status: 400;
        data: Error;
      }
    | {
        status: 401;
        data: Error;
      }
    | {
        status: 422;
        data: Error;
      }
  >(
    '/tracks',
    oazapfts.multipart({
      ...opts,
      method: 'POST',
      body,
    }),
  );
}
/**
 * Performs a playlist search based on a query
 */
export function getPlaylists(
  {
    q,
    access,
    showTracks,
    limit,
    offset,
    linkedPartitioning,
  }: {
    q?: string;
    access?: ('playable' | 'preview' | 'blocked')[];
    showTracks?: boolean;
    limit?: number;
    offset?: number;
    linkedPartitioning?: boolean;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Playlists | PlaylistsArray;
      }
    | {
        status: 400;
        data: Error;
      }
    | {
        status: 401;
        data: Error;
      }
  >(
    `/playlists${QS.query(
      QS.explode({
        q,
        show_tracks: showTracks,
        limit,
        offset,
        linked_partitioning: linkedPartitioning,
      }),
      QS.form({
        access,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Creates a playlist.
 */
export function postPlaylists(
  {
    createUpdatePlaylistRequest,
  }: {
    createUpdatePlaylistRequest?: CreateUpdatePlaylistRequest;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 201;
        data: Playlist;
      }
    | {
        status: 401;
        data: Error;
      }
    | {
        status: 404;
        data: Error;
      }
  >(
    '/playlists',
    oazapfts.json({
      ...opts,
      method: 'POST',
      body: createUpdatePlaylistRequest,
    }),
  );
}
/**
 * Performs a user search based on a query
 */
export function getUsers(
  {
    q,
    ids,
    urns,
    limit,
    offset,
    linkedPartitioning,
  }: {
    q?: string;
    ids?: string;
    urns?: string;
    limit?: number;
    offset?: number;
    linkedPartitioning?: boolean;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Users;
      }
    | {
        status: 400;
        data: Error;
      }
    | {
        status: 401;
        data: Error;
      }
  >(
    `/users${QS.query(
      QS.explode({
        q,
        ids,
        urns,
        limit,
        offset,
        linked_partitioning: linkedPartitioning,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns a playlist.
 */
export function getPlaylistsByPlaylistUrn(
  {
    playlistUrn,
    secretToken,
    access,
    showTracks,
  }: {
    playlistUrn: string;
    secretToken?: string;
    access?: ('playable' | 'preview' | 'blocked')[];
    showTracks?: boolean;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Playlist;
      }
    | {
        status: 400;
        data: Error;
      }
    | {
        status: 401;
        data: Error;
      }
  >(
    `/playlists/${encodeURIComponent(playlistUrn)}${QS.query(
      QS.explode({
        secret_token: secretToken,
        show_tracks: showTracks,
      }),
      QS.form({
        access,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Updates a playlist.
 */
export function putPlaylistsByPlaylistUrn(
  {
    playlistUrn,
    createUpdatePlaylistRequest,
  }: {
    playlistUrn: string;
    createUpdatePlaylistRequest?: CreateUpdatePlaylistRequest;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Playlist;
      }
    | {
        status: 401;
        data: Error;
      }
    | {
        status: 404;
        data: Error;
      }
  >(
    `/playlists/${encodeURIComponent(playlistUrn)}`,
    oazapfts.json({
      ...opts,
      method: 'PUT',
      body: createUpdatePlaylistRequest,
    }),
  );
}
/**
 * Deletes a playlist.
 */
export function deletePlaylistsByPlaylistUrn(
  {
    playlistUrn,
  }: {
    playlistUrn: string;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
      }
    | {
        status: 404;
        data: Error;
      }
  >(`/playlists/${encodeURIComponent(playlistUrn)}`, {
    ...opts,
    method: 'DELETE',
  });
}
/**
 * Returns tracks under a playlist.
 */
export function getPlaylistsByPlaylistUrnTracks(
  {
    playlistUrn,
    secretToken,
    access,
    linkedPartitioning,
  }: {
    playlistUrn: string;
    secretToken?: string;
    access?: ('playable' | 'preview' | 'blocked')[];
    linkedPartitioning?: boolean;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Tracks | TracksList;
      }
    | {
        status: 400;
        data: Error;
      }
    | {
        status: 401;
        data: Error;
      }
  >(
    `/playlists/${encodeURIComponent(playlistUrn)}/tracks${QS.query(
      QS.explode({
        secret_token: secretToken,
        linked_partitioning: linkedPartitioning,
      }),
      QS.form({
        access,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns a collection of playlist's reposters.
 */
export function getPlaylistsByPlaylistUrnReposters(
  {
    playlistUrn,
    limit,
  }: {
    playlistUrn: string;
    limit?: number;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Users;
      }
    | {
        status: 401;
        data: Error;
      }
    | {
        status: 404;
        data: Error;
      }
  >(
    `/playlists/${encodeURIComponent(playlistUrn)}/reposters${QS.query(
      QS.explode({
        limit,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns a track.
 */
export function getTracksByTrackUrn(
  {
    trackUrn,
    secretToken,
  }: {
    trackUrn: string;
    secretToken?: string;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Track;
      }
    | {
        status: 401;
        data: Error;
      }
    | {
        status: 404;
        data: Error;
      }
  >(
    `/tracks/${encodeURIComponent(trackUrn)}${QS.query(
      QS.explode({
        secret_token: secretToken,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Updates a track's information.
 */
export function putTracksByTrackUrn(
  {
    trackUrn,
    trackMetadataRequest,
  }: {
    trackUrn: string;
    trackMetadataRequest?: TrackMetadataRequest;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Track;
      }
    | {
        status: 400;
        data: Error;
      }
    | {
        status: 401;
        data: Error;
      }
  >(
    `/tracks/${encodeURIComponent(trackUrn)}`,
    oazapfts.json({
      ...opts,
      method: 'PUT',
      body: trackMetadataRequest,
    }),
  );
}
/**
 * Deletes a track.
 */
export function deleteTracksByTrackUrn(
  {
    trackUrn,
  }: {
    trackUrn: string;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
      }
    | {
        status: 404;
        data: Error;
      }
  >(`/tracks/${encodeURIComponent(trackUrn)}`, {
    ...opts,
    method: 'DELETE',
  });
}
/**
 * Starts playback of a preview of the track
 */
export function getTracksByTrackUrnPreview(
  {
    trackUrn,
    secretToken,
  }: {
    trackUrn: string;
    secretToken?: string;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 302;
        data: Found;
      }
    | {
        status: 401;
        data: Error;
      }
    | {
        status: 404;
        data: Error;
      }
  >(
    `/tracks/${encodeURIComponent(trackUrn)}/preview${QS.query(
      QS.explode({
        secret_token: secretToken,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns a track's streamable URLs (needs to keep using authentication)
 */
export function getTracksByTrackUrnStreams(
  {
    trackUrn,
    secretToken,
  }: {
    trackUrn: string;
    secretToken?: string;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Streams;
      }
    | {
        status: 401;
        data: Error;
      }
    | {
        status: 404;
        data: Error;
      }
  >(
    `/tracks/${encodeURIComponent(trackUrn)}/streams${QS.query(
      QS.explode({
        secret_token: secretToken,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns the comments posted on the track(track_urn).
 */
export function getTracksByTrackUrnComments(
  {
    trackUrn,
    limit,
    offset,
    linkedPartitioning,
  }: {
    trackUrn: string;
    limit?: number;
    offset?: number;
    linkedPartitioning?: boolean;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Comments;
      }
    | {
        status: 401;
        data: Error;
      }
    | {
        status: 404;
        data: Error;
      }
  >(
    `/tracks/${encodeURIComponent(trackUrn)}/comments${QS.query(
      QS.explode({
        limit,
        offset,
        linked_partitioning: linkedPartitioning,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns the newly created comment on success
 */
export function postTracksByTrackUrnComments(
  {
    trackUrn,
    body,
  }: {
    trackUrn: string;
    body: {
      comment?: {
        /** Comment's content */
        body: string;
        /** Timestamp of a comment. String or float representation is supported */
        timestamp?: string | number;
      };
    };
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 201;
        data: Comment;
      }
    | {
        status: 422;
        data: Error;
      }
    | {
        status: 429;
        data: TooManyRequests;
      }
  >(
    `/tracks/${encodeURIComponent(trackUrn)}/comments`,
    oazapfts.json({
      ...opts,
      method: 'POST',
      body,
    }),
  );
}
/**
 * Returns a list of users who have favorited or liked the track.
 */
export function getTracksByTrackUrnFavoriters(
  {
    trackUrn,
    limit,
    linkedPartitioning,
  }: {
    trackUrn: string;
    limit?: number;
    linkedPartitioning?: boolean;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Users;
      }
    | {
        status: 401;
        data: Error;
      }
    | {
        status: 404;
        data: Error;
      }
  >(
    `/tracks/${encodeURIComponent(trackUrn)}/favoriters${QS.query(
      QS.explode({
        limit,
        linked_partitioning: linkedPartitioning,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns a collection of track's reposters.
 */
export function getTracksByTrackUrnReposters(
  {
    trackUrn,
    limit,
  }: {
    trackUrn: string;
    limit?: number;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Users;
      }
    | {
        status: 401;
        data: Error;
      }
    | {
        status: 404;
        data: Error;
      }
  >(
    `/tracks/${encodeURIComponent(trackUrn)}/reposters${QS.query(
      QS.explode({
        limit,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns all related tracks of track on SoundCloud.
 */
export function getTracksByTrackUrnRelated(
  {
    trackUrn,
    access,
    limit,
    offset,
    linkedPartitioning,
  }: {
    trackUrn: string;
    access?: ('playable' | 'preview' | 'blocked')[];
    limit?: number;
    offset?: number;
    linkedPartitioning?: boolean;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Tracks | TracksList;
      }
    | {
        status: 401;
        data: Error;
      }
    | {
        status: 404;
        data: Error;
      }
  >(
    `/tracks/${encodeURIComponent(trackUrn)}/related${QS.query(
      QS.form({
        access,
      }),
      QS.explode({
        limit,
        offset,
        linked_partitioning: linkedPartitioning,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Resolves soundcloud.com and on.soundcloud.com URLs to Resource URLs to use with the API.
 */
export function getResolve(
  {
    url,
  }: {
    url: string;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 302;
        data: Found;
      }
    | {
        status: 404;
        data: Error;
      }
  >(
    `/resolve${QS.query(
      QS.explode({
        url,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns a user.
 */
export function getUsersByUserUrn(
  {
    userUrn,
  }: {
    userUrn: string;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: User;
      }
    | {
        status: 401;
        data: Error;
      }
    | {
        status: 404;
        data: Error;
      }
  >(`/users/${encodeURIComponent(userUrn)}`, {
    ...opts,
  });
}
/**
 * Returns a list of user's favorited or liked tracks. (use /users/:userId/likes/tracks instead, to fetch a user's likes)
 */
export function getUsersByUserUrnFavorites(
  {
    userUrn,
    limit,
    linkedPartitioning,
  }: {
    userUrn: string;
    limit?: number;
    linkedPartitioning?: boolean;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Tracks | TracksList;
      }
    | {
        status: 401;
        data: Error;
      }
  >(
    `/users/${encodeURIComponent(userUrn)}/favorites${QS.query(
      QS.explode({
        limit,
        linked_partitioning: linkedPartitioning,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns a list of user’s followers.
 */
export function getUsersByUserUrnFollowers(
  {
    userUrn,
    limit,
  }: {
    userUrn: string;
    limit?: number;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Users;
      }
    | {
        status: 401;
        data: Error;
      }
  >(
    `/users/${encodeURIComponent(userUrn)}/followers${QS.query(
      QS.explode({
        limit,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns a list of user’s followings.
 */
export function getUsersByUserUrnFollowings(
  {
    userUrn,
    limit,
  }: {
    userUrn: string;
    limit?: number;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Users;
      }
    | {
        status: 401;
        data: Error;
      }
  >(
    `/users/${encodeURIComponent(userUrn)}/followings${QS.query(
      QS.explode({
        limit,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns a user's following. (use /users/{user_urn} instead, to fetch the user details)
 */
export function getUsersByUserUrnFollowingsAndFollowingUrn(
  {
    userUrn,
    followingUrn,
  }: {
    userUrn: string;
    followingUrn: string;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: User;
      }
    | {
        status: 401;
        data: Error;
      }
    | {
        status: 404;
        data: Error;
      }
  >(
    `/users/${encodeURIComponent(userUrn)}/followings/${encodeURIComponent(followingUrn)}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns a list of user's playlists.
 */
export function getUsersByUserUrnPlaylists(
  {
    userUrn,
    access,
    showTracks,
    limit,
    linkedPartitioning,
  }: {
    userUrn: string;
    access?: ('playable' | 'preview' | 'blocked')[];
    showTracks?: boolean;
    limit?: number;
    linkedPartitioning?: boolean;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Playlists | PlaylistsArray;
      }
    | {
        status: 401;
        data: Error;
      }
  >(
    `/users/${encodeURIComponent(userUrn)}/playlists${QS.query(
      QS.form({
        access,
      }),
      QS.explode({
        show_tracks: showTracks,
        limit,
        linked_partitioning: linkedPartitioning,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns a list of user's tracks.
 */
export function getUsersByUserUrnTracks(
  {
    userUrn,
    access,
    limit,
    linkedPartitioning,
  }: {
    userUrn: string;
    access?: ('playable' | 'preview' | 'blocked')[];
    limit?: number;
    linkedPartitioning?: boolean;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Tracks | TracksList;
      }
    | {
        status: 401;
        data: Error;
      }
  >(
    `/users/${encodeURIComponent(userUrn)}/tracks${QS.query(
      QS.form({
        access,
      }),
      QS.explode({
        limit,
        linked_partitioning: linkedPartitioning,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns list of user's links added to their profile (website, facebook, instagram).
 */
export function getUsersByUserUrnWebProfiles(
  {
    userUrn,
    limit,
  }: {
    userUrn: string;
    limit?: number;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: WebProfiles;
      }
    | {
        status: 401;
        data: Error;
      }
  >(
    `/users/${encodeURIComponent(userUrn)}/web-profiles${QS.query(
      QS.explode({
        limit,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns a list of user's liked tracks.
 */
export function getUsersByUserUrnLikesTracks(
  {
    userUrn,
    access,
    limit,
    linkedPartitioning,
  }: {
    userUrn: string;
    access?: ('playable' | 'preview' | 'blocked')[];
    limit?: number;
    linkedPartitioning?: boolean;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Tracks | TracksList;
      }
    | {
        status: 400;
        data: Error;
      }
    | {
        status: 401;
        data: Error;
      }
    | {
        status: 404;
        data: Error;
      }
  >(
    `/users/${encodeURIComponent(userUrn)}/likes/tracks${QS.query(
      QS.form({
        access,
      }),
      QS.explode({
        limit,
        linked_partitioning: linkedPartitioning,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Returns a list of user's liked playlists.
 */
export function getUsersByUserUrnLikesPlaylists(
  {
    userUrn,
    limit,
    linkedPartitioning,
  }: {
    userUrn: string;
    limit?: number;
    linkedPartitioning?: boolean;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Playlists | PlaylistsArray;
      }
    | {
        status: 400;
        data: Error;
      }
    | {
        status: 401;
        data: Error;
      }
    | {
        status: 404;
        data: Error;
      }
  >(
    `/users/${encodeURIComponent(userUrn)}/likes/playlists${QS.query(
      QS.explode({
        limit,
        linked_partitioning: linkedPartitioning,
      }),
    )}`,
    {
      ...opts,
    },
  );
}
/**
 * Likes a track.
 */
export function postLikesTracksByTrackUrn(
  {
    trackUrn,
  }: {
    trackUrn: string;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Blob;
      }
    | {
        status: 400;
        data: Error;
      }
    | {
        status: 401;
        data: Error;
      }
    | {
        status: 404;
        data: Error;
      }
    | {
        status: 429;
        data: TooManyRequests;
      }
  >(`/likes/tracks/${encodeURIComponent(trackUrn)}`, {
    ...opts,
    method: 'POST',
  });
}
/**
 * Unlikes a track.
 */
export function deleteLikesTracksByTrackUrn(
  {
    trackUrn,
  }: {
    trackUrn: string;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Blob;
      }
    | {
        status: 400;
        data: Error;
      }
    | {
        status: 404;
        data: Error;
      }
  >(`/likes/tracks/${encodeURIComponent(trackUrn)}`, {
    ...opts,
    method: 'DELETE',
  });
}
/**
 * Likes a playlist.
 */
export function postLikesPlaylistsByPlaylistUrn(
  {
    playlistUrn,
  }: {
    playlistUrn: string;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Blob;
      }
    | {
        status: 400;
        data: Error;
      }
    | {
        status: 401;
        data: Error;
      }
    | {
        status: 404;
        data: Error;
      }
    | {
        status: 429;
        data: TooManyRequests;
      }
  >(`/likes/playlists/${encodeURIComponent(playlistUrn)}`, {
    ...opts,
    method: 'POST',
  });
}
/**
 * Unlikes a playlist.
 */
export function deleteLikesPlaylistsByPlaylistUrn(
  {
    playlistUrn,
  }: {
    playlistUrn: string;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
        data: Blob;
      }
    | {
        status: 400;
        data: Error;
      }
    | {
        status: 404;
        data: Error;
      }
  >(`/likes/playlists/${encodeURIComponent(playlistUrn)}`, {
    ...opts,
    method: 'DELETE',
  });
}
/**
 * Reposts a track as the authenticated user
 */
export function postRepostsTracksByTrackUrn(
  {
    trackUrn,
  }: {
    trackUrn: string;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 201;
      }
    | {
        status: 401;
        data: Error;
      }
    | {
        status: 404;
        data: Error;
      }
  >(`/reposts/tracks/${encodeURIComponent(trackUrn)}`, {
    ...opts,
    method: 'POST',
  });
}
/**
 * Removes a repost on a track as the authenticated user
 */
export function deleteRepostsTracksByTrackUrn(
  {
    trackUrn,
  }: {
    trackUrn: string;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
      }
    | {
        status: 401;
        data: Error;
      }
    | {
        status: 404;
        data: Error;
      }
  >(`/reposts/tracks/${encodeURIComponent(trackUrn)}`, {
    ...opts,
    method: 'DELETE',
  });
}
/**
 * Reposts a playlist as the authenticated user
 */
export function postRepostsPlaylistsByPlaylistUrn(
  {
    playlistUrn,
  }: {
    playlistUrn: string;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 201;
      }
    | {
        status: 401;
        data: Error;
      }
    | {
        status: 404;
        data: Error;
      }
  >(`/reposts/playlists/${encodeURIComponent(playlistUrn)}`, {
    ...opts,
    method: 'POST',
  });
}
/**
 * Removes a repost on a playlist as the authenticated user
 */
export function deleteRepostsPlaylistsByPlaylistUrn(
  {
    playlistUrn,
  }: {
    playlistUrn: string;
  },
  opts?: Oazapfts.RequestOpts,
) {
  return oazapfts.fetchJson<
    | {
        status: 200;
      }
    | {
        status: 401;
        data: Error;
      }
    | {
        status: 404;
        data: Error;
      }
  >(`/reposts/playlists/${encodeURIComponent(playlistUrn)}`, {
    ...opts,
    method: 'DELETE',
  });
}
/**
 * invalidates session associated with current token
 */
export function postSignOut(opts?: Oazapfts.RequestOpts) {
  return oazapfts.fetchText('/sign-out', {
    ...opts,
    method: 'POST',
  });
}
