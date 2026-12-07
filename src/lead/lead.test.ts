import { describe, expect, test } from 'vite-plus/test';
import { submitLead } from './lead';
import type { LeadDeps, LeadEmail } from './lead';

function makeDeps(overrides: Partial<LeadDeps> = {}) {
  const sent: LeadEmail[] = [];
  const deps: LeadDeps = {
    verifyHuman: async () => true,
    sendEmail: async (email) => {
      sent.push(email);
    },
    businessName: 'Peaks & Pavement',
    recipient: 'owner@client.test',
    cc: 'dev@agency.test',
    from: 'website@client.test',
    ...overrides,
  };
  return { deps, sent };
}

const validFields = {
  name: 'Jamie Rivera',
  email: 'jamie@example.com',
  vehicle: '2024 4Runner TRD Pro',
  pickupDate: '2027-01-15',
  pickupLocation: 'Denver International Airport (DIA)',
  dropoffDate: '2027-01-19',
  dropoffLocation: 'Downtown RiNo Depot',
  message: '',
};

describe('submitLead', () => {
  test('sends one email to the owner, cc the developer, reply-to the visitor', async () => {
    const { deps, sent } = makeDeps();

    const result = await submitLead({ fields: validFields, turnstileToken: 'token' }, deps);

    expect(result).toEqual({ status: 'sent' });
    expect(sent).toHaveLength(1);
    expect(sent[0]).toMatchObject({
      to: 'owner@client.test',
      cc: 'dev@agency.test',
      from: 'website@client.test',
      replyTo: 'jamie@example.com',
      subject: 'Rental request: 2024 4Runner TRD Pro for Jamie Rivera',
    });
    expect(sent[0]?.text).toContain('Vehicle: 2024 4Runner TRD Pro');
    expect(sent[0]?.text).toContain('Pick up: 2027-01-15 at Denver International Airport (DIA)');
    expect(sent[0]?.text).toContain('Drop off: 2027-01-19 at Downtown RiNo Depot');
    expect(sent[0]?.text).toContain('Message: none');
  });

  test('includes the message when the renter adds one', async () => {
    const { deps, sent } = makeDeps();

    await submitLead(
      { fields: { ...validFields, message: 'Landing at DIA at 9pm, need two ski boxes.' }, turnstileToken: 'token' },
      deps,
    );

    expect(sent[0]?.text).toContain('Landing at DIA at 9pm, need two ski boxes.');
  });

  test('rejects a drop-off date before the pick-up date', async () => {
    const { deps, sent } = makeDeps();

    const result = await submitLead(
      { fields: { ...validFields, dropoffDate: '2027-01-10' }, turnstileToken: 'token' },
      deps,
    );

    expect(result).toEqual({
      status: 'invalid',
      fieldErrors: { dropoffDate: 'Drop-off must be on or after the pick-up date' },
    });
    expect(sent).toHaveLength(0);
  });

  test('returns field errors and sends nothing when input is invalid', async () => {
    const { deps, sent } = makeDeps();

    const result = await submitLead(
      {
        fields: { ...validFields, name: 'J', email: 'not-an-email', vehicle: '', pickupDate: 'next friday' },
        turnstileToken: 'token',
      },
      deps,
    );

    expect(result.status).toBe('invalid');
    if (result.status === 'invalid') {
      expect(Object.keys(result.fieldErrors).toSorted()).toEqual(['email', 'name', 'pickupDate', 'vehicle']);
    }
    expect(sent).toHaveLength(0);
  });

  test('rejects as a bot when the token is missing', async () => {
    const { deps, sent } = makeDeps();

    const result = await submitLead({ fields: validFields, turnstileToken: undefined }, deps);

    expect(result).toEqual({ status: 'rejected-bot' });
    expect(sent).toHaveLength(0);
  });

  test('rejects as a bot when verification fails', async () => {
    const { deps, sent } = makeDeps({ verifyHuman: async () => false });

    const result = await submitLead({ fields: validFields, turnstileToken: 'token' }, deps);

    expect(result).toEqual({ status: 'rejected-bot' });
    expect(sent).toHaveLength(0);
  });

  test('reports send-failed when the email provider throws', async () => {
    const { deps } = makeDeps({
      sendEmail: async () => {
        throw new Error('provider down');
      },
    });

    const result = await submitLead({ fields: validFields, turnstileToken: 'token' }, deps);

    expect(result).toEqual({ status: 'send-failed' });
  });
});
