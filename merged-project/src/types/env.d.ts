declare namespace NodeJS {
  interface ProcessEnv {
    NEXT_PUBLIC_SUPABASE_URL: string;
    NEXT_PUBLIC_SUPABASE_ANON_KEY: string;
    SUPABASE_SERVICE_ROLE_KEY?: string;

    NEXT_PUBLIC_BASE_URL?: string;

    THRIVECART_SINGLE_URL_LIVE?: string;
    THRIVECART_COUPLES_URL_LIVE?: string;
    THRIVECART_PREMIUM_SINGLE_URL_LIVE?: string;
    THRIVECART_PREMIUM_COUPLES_URL_LIVE?: string;

    OPENAI_API_KEY?: string;
    BLOB_READ_WRITE_TOKEN?: string;
  }
}


