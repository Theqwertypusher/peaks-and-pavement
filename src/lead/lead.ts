import { z } from 'zod';

const isoDate = z.iso.date('Please pick a date');
const DATE_FIELDS = new Set<PropertyKey | undefined>(['pickupDate', 'dropoffDate']);
const choice = (message: string) => z.string().trim().min(2, message).max(80);

export const leadSchema = z
  .object({
    name: z.string().trim().min(2, 'Please enter your name').max(80),
    email: z.email('Please enter a valid email address').max(120),
    vehicle: choice('Please choose a vehicle'),
    pickupDate: isoDate,
    pickupLocation: choice('Please choose a pick-up location'),
    dropoffDate: isoDate,
    dropoffLocation: choice('Please choose a drop-off location'),
    message: z.string().trim().max(2000).optional(),
  })
  .refine((lead) => lead.dropoffDate >= lead.pickupDate, {
    path: ['dropoffDate'],
    message: 'Drop-off must be on or after the pick-up date',
    when: ({ issues }) => !issues.some((issue) => DATE_FIELDS.has(issue.path?.[0])),
  });

export type Lead = z.infer<typeof leadSchema>;
export type LeadFieldErrors = Partial<Record<keyof Lead, string>>;

export type LeadResult =
  | { status: 'sent' }
  | { status: 'invalid'; fieldErrors: LeadFieldErrors }
  | { status: 'rejected-bot' }
  | { status: 'send-failed' };

export interface LeadEmail {
  to: string;
  cc: string | undefined;
  from: string;
  replyTo: string;
  subject: string;
  text: string;
}

export interface LeadDeps {
  verifyHuman: (token: string) => Promise<boolean>;
  sendEmail: (email: LeadEmail) => Promise<void>;
  businessName: string;
  recipient: string;
  cc: string | undefined;
  from: string;
}

export interface LeadSubmission {
  fields: Record<string, unknown>;
  turnstileToken: string | undefined;
}

export async function submitLead(submission: LeadSubmission, deps: LeadDeps): Promise<LeadResult> {
  const parsed = leadSchema.safeParse(submission.fields);
  if (!parsed.success) {
    return { status: 'invalid', fieldErrors: toFieldErrors(parsed.error) };
  }

  const isHuman = submission.turnstileToken ? await deps.verifyHuman(submission.turnstileToken) : false;
  if (!isHuman) {
    return { status: 'rejected-bot' };
  }

  try {
    await deps.sendEmail(formatLeadEmail(parsed.data, deps));
    return { status: 'sent' };
  } catch {
    return { status: 'send-failed' };
  }
}

function formatLeadEmail(lead: Lead, deps: LeadDeps): LeadEmail {
  const lines = [
    `New rental request from the ${deps.businessName} website`,
    '',
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    `Vehicle: ${lead.vehicle}`,
    `Pick up: ${lead.pickupDate} at ${lead.pickupLocation}`,
    `Drop off: ${lead.dropoffDate} at ${lead.dropoffLocation}`,
    '',
    `Message: ${lead.message || 'none'}`,
  ];
  return {
    to: deps.recipient,
    cc: deps.cc,
    from: deps.from,
    replyTo: lead.email,
    subject: `Rental request: ${lead.vehicle} for ${lead.name}`,
    text: lines.join('\n'),
  };
}

function toFieldErrors(error: z.ZodError): LeadFieldErrors {
  const fieldErrors: LeadFieldErrors = {};
  for (const issue of error.issues) {
    const field = issue.path[0];
    if (isLeadField(field) && fieldErrors[field] === undefined) {
      fieldErrors[field] = issue.message;
    }
  }
  return fieldErrors;
}

export const leadFields = leadSchema.keyof();

function isLeadField(value: unknown): value is keyof Lead {
  return leadFields.safeParse(value).success;
}
