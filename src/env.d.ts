declare module 'cloudflare:workers' {
  export const env: {
    EMAIL: import('./lead').SendEmailBinding;
    TURNSTILE_SECRET: string;
    LEAD_TO: string;
    LEAD_CC: string;
    LEAD_FROM: string;
  };
}
