import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

function createFallbackClient() {
  const notConfiguredError = new Error(
    'Supabase is not configured. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your environment variables.'
  );

  const createQueryBuilder = () => {
    const result = Promise.resolve({ data: [], error: null });
    const builder = {
      select: () => builder,
      order: () => result,
      eq: () => builder,
      neq: () => builder,
      insert: () => Promise.resolve({ data: null, error: notConfiguredError }),
      update: () => builder,
      delete: () => builder,
      then: (onFulfilled, onRejected) => result.then(onFulfilled, onRejected),
      catch: (onRejected) => result.catch(onRejected),
    };
    return builder;
  };

  const noopChannel = {
    on: () => noopChannel,
    subscribe: () => noopChannel,
  };

  return {
    auth: {
      getSession: () => Promise.resolve({ data: { session: null }, error: null }),
      onAuthStateChange: () => ({
        data: { subscription: { unsubscribe: () => {} } },
      }),
      signInWithOAuth: () => Promise.resolve({ data: null, error: notConfiguredError }),
      signInWithPassword: () => Promise.resolve({ data: null, error: notConfiguredError }),
      signUp: () => Promise.resolve({ data: null, error: notConfiguredError }),
      signOut: () => Promise.resolve({ error: null }),
    },
    from: () => createQueryBuilder(),
    channel: () => noopChannel,
    removeChannel: () => {},
    storage: {
      from: () => ({
        upload: () => Promise.resolve({ data: null, error: notConfiguredError }),
        getPublicUrl: () => ({ data: { publicUrl: '' } }),
      }),
    },
  };
}

if (!isSupabaseConfigured) {
  console.warn(
    'Supabase environment variables (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY) are missing. Running with fallback content.'
  );
}

export const supabase = isSupabaseConfigured
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : createFallbackClient();
