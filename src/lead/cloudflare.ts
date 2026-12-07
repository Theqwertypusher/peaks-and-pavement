import type { LeadEmail } from './lead';

const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

export interface SendEmailBinding {
  send: (message: {
    to: string;
    cc?: string;
    from: string;
    replyTo?: string;
    subject: string;
    text: string;
  }) => Promise<unknown>;
}

export function turnstileVerifier(secret: string, remoteIp: string | undefined) {
  return async (token: string): Promise<boolean> => {
    const body = new FormData();
    body.append('secret', secret);
    body.append('response', token);
    if (remoteIp) {
      body.append('remoteip', remoteIp);
    }
    const response = await fetch(TURNSTILE_VERIFY_URL, { method: 'POST', body });
    if (!response.ok) {
      return false;
    }
    return isSuccess(await response.json());
  };
}

export function cloudflareEmailSender(binding: SendEmailBinding) {
  return async (email: LeadEmail): Promise<void> => {
    await binding.send({
      to: email.to,
      ...(email.cc ? { cc: email.cc } : {}),
      from: email.from,
      replyTo: email.replyTo,
      subject: email.subject,
      text: email.text,
    });
  };
}

function isSuccess(value: unknown): boolean {
  return typeof value === 'object' && value !== null && 'success' in value && value.success === true;
}
