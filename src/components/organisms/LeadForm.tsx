import { actions } from 'astro:actions';
import { useEffect, useState, useSyncExternalStore } from 'react';
import type { FormEvent, SubmitEvent } from 'react';
import Button from '@/components/atoms/Button';
import Icon from '@/components/atoms/Icon';
import FormField from '@/components/molecules/FormField';
import type { LeadFieldErrors, LeadResult } from '@/lead';

const TURNSTILE_SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js';

type FormState =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'sent' }
  | { kind: 'invalid'; fieldErrors: LeadFieldErrors }
  | { kind: 'failed'; message: string };

interface LeadFormProps {
  vehicles: { id: string; name: string }[];
  locations: string[];
  successMessage: string;
  turnstileSiteKey: string;
}

function useTurnstileScript() {
  useEffect(() => {
    if (document.querySelector(`script[src="${TURNSTILE_SCRIPT}"]`)) {
      return;
    }
    const script = document.createElement('script');
    script.src = TURNSTILE_SCRIPT;
    script.async = true;
    document.head.append(script);
  }, []);
}

const ignoreChanges = () => () => {};

function useRequestedVehicleId() {
  return useSyncExternalStore(
    ignoreChanges,
    () => new URLSearchParams(window.location.search).get('vehicle'),
    () => null,
  );
}

function clearFieldError(state: FormState, field: string): FormState {
  if (state.kind !== 'invalid' || !(field in state.fieldErrors)) {
    return state;
  }
  const fieldErrors = Object.fromEntries(Object.entries(state.fieldErrors).filter(([name]) => name !== field));
  return { kind: 'invalid', fieldErrors };
}

function toFormState(result: LeadResult): FormState {
  if (result.status === 'sent') {
    return { kind: 'sent' };
  }
  if (result.status === 'invalid') {
    return { kind: 'invalid', fieldErrors: result.fieldErrors };
  }
  if (result.status === 'rejected-bot') {
    return { kind: 'failed', message: 'Please complete the verification check and try again.' };
  }
  return { kind: 'failed', message: 'We could not send your request. Please try again or call us.' };
}

interface RentalFieldsProps {
  vehicleNames: string[];
  requestedVehicle: string | undefined;
  locations: string[];
  errors: LeadFieldErrors;
}

function RentalFields({ vehicleNames, requestedVehicle, locations, errors }: RentalFieldsProps) {
  return (
    <>
      <FormField
        key={requestedVehicle ?? 'none'}
        name="vehicle"
        label="Vehicle"
        options={vehicleNames}
        defaultValue={requestedVehicle}
        required
        wide
        error={errors.vehicle}
      />
      <FormField name="pickupDate" label="Pick up date" type="date" required error={errors.pickupDate} />
      <FormField
        name="pickupLocation"
        label="Pick up location"
        options={locations}
        required
        error={errors.pickupLocation}
      />
      <FormField name="dropoffDate" label="Drop off date" type="date" required error={errors.dropoffDate} />
      <FormField
        name="dropoffLocation"
        label="Drop off location"
        options={locations}
        required
        error={errors.dropoffLocation}
      />
      <FormField name="name" label="Name" autoComplete="name" required error={errors.name} />
      <FormField
        name="email"
        label="Email address"
        type="email"
        autoComplete="email"
        placeholder="explorer@example.com"
        required
        error={errors.email}
      />
      <FormField
        name="message"
        label="Message"
        multiline
        wide
        placeholder="Tell us about your route, ski/camp gear add-ons, or flight arrival details..."
        error={errors.message}
      />
    </>
  );
}

export default function LeadForm({ vehicles, locations, successMessage, turnstileSiteKey }: LeadFormProps) {
  const [state, setState] = useState<FormState>({ kind: 'idle' });
  const requestedId = useRequestedVehicleId();
  const hydrated = useSyncExternalStore(
    ignoreChanges,
    () => true,
    () => false,
  );
  useTurnstileScript();

  async function handleSubmit(form: HTMLFormElement) {
    setState({ kind: 'submitting' });
    const { data, error } = await actions.submitLead(new FormData(form));
    setState(
      error
        ? { kind: 'failed', message: 'Something went wrong sending your request. Please try again.' }
        : toFormState(data),
    );
  }

  function onChange({ target }: FormEvent<HTMLFormElement>) {
    if ('name' in target && typeof target.name === 'string') {
      const field = target.name;
      setState((current) => clearFieldError(current, field));
    }
  }

  function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    void handleSubmit(event.currentTarget);
  }

  if (state.kind === 'sent') {
    return (
      <output className="block rounded-button bg-brand-900/60 p-4 text-body-sm text-brand-200">{successMessage}</output>
    );
  }

  return (
    <form className="grid gap-4 md:grid-cols-2" noValidate onChange={onChange} onSubmit={onSubmit}>
      <RentalFields
        vehicleNames={vehicles.map((vehicle) => vehicle.name)}
        requestedVehicle={vehicles.find((vehicle) => vehicle.id === requestedId)?.name}
        locations={locations}
        errors={state.kind === 'invalid' ? state.fieldErrors : {}}
      />
      <div className="cf-turnstile md:col-span-2" data-sitekey={turnstileSiteKey} data-theme="dark" />
      {state.kind === 'failed' ? (
        <p role="alert" className="text-body-sm text-danger md:col-span-2">
          {state.message}
        </p>
      ) : null}
      <div className="mt-1 rounded-button shadow-glow md:col-span-2">
        <Button type="submit" size="lg" fill disabled={!hydrated || state.kind === 'submitting'}>
          {state.kind === 'submitting' ? 'Sending…' : 'Submit rental request'}
          <Icon name="arrow" />
        </Button>
      </div>
    </form>
  );
}
