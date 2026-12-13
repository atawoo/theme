import { ref } from 'vue';

/**
 * Who's logged in, for every atawoo site. The contract each site's server keeps:
 *
 *   GET  /api/me        { session: { did, handle, displayName?, avatar?, … } | null, … }
 *   POST /oauth/login   { identifier, returnTo } → { url }   (off to the account's server)
 *   POST /oauth/logout  ends this browser's login
 *
 * A site may put more in /api/me, beside the session or in it: `me` holds the whole answer.
 */

export interface Session {
  did: string;
  handle: string | null;
  displayName?: string | null;
  /** https://cdn.bsky.app/… */
  avatar?: string | null;
}

export const session = ref<Session | null>(null);
/** The whole /api/me answer, for whatever else a site puts in it. */
export const me = ref<Record<string, unknown> | null>(null);
export const sessionLoaded = ref(false);

async function call<T>(path: string, body?: unknown): Promise<T> {
  const res = await fetch(path, {
    method: body === undefined ? 'GET' : 'POST',
    headers: body === undefined ? undefined : { 'content-type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string; message?: string };
  if (!res.ok) throw new Error(data.error ?? data.message ?? `Request failed (${res.status})`);
  return data;
}

let loading: Promise<void> | undefined;

/** Asks once; asking again while it runs gets the same answer. `force` asks anew. */
export function loadSession(force = false): Promise<void> {
  if (loading && !force) return loading;
  loading = (async () => {
    try {
      const answer = await call<{ session: Session | null } & Record<string, unknown>>('/api/me');
      me.value = answer;
      session.value = answer.session ?? null;
    } catch {
      session.value = null;
    } finally {
      sessionLoaded.value = true;
    }
  })();
  return loading;
}

/** Starts a login and leaves for the account's server; back to `returnTo` (this page) afterwards. */
export async function login(identifier: string, returnTo = location.pathname + location.search): Promise<void> {
  const { url } = await call<{ url: string }>('/oauth/login', { identifier: identifier.trim().replace(/^@/, ''), returnTo });
  location.href = url;
}

export async function logout(): Promise<void> {
  await call('/oauth/logout', {});
  session.value = null;
}
