export const fieldClass =
  'w-full rounded-button border border-border/40 bg-sunken px-4 py-3 text-body text-ink transition-colors placeholder:text-muted focus:border-brand-200 aria-invalid:border-danger';

interface TextInputProps {
  id: string;
  name: string;
  type?: 'text' | 'email' | 'date';
  autoComplete?: string;
  placeholder?: string | undefined;
  required?: boolean;
  multiline?: boolean;
  describedBy?: string | undefined;
  invalid?: boolean;
}

export default function TextInput(props: TextInputProps) {
  const shared = {
    id: props.id,
    name: props.name,
    required: props.required ?? false,
    'aria-invalid': props.invalid ?? false,
    ...(props.describedBy ? { 'aria-describedby': props.describedBy } : {}),
    ...(props.placeholder ? { placeholder: props.placeholder } : {}),
    className: fieldClass,
  };
  if (props.multiline) {
    return <textarea {...shared} rows={3} />;
  }
  return <input {...shared} type={props.type ?? 'text'} autoComplete={props.autoComplete ?? 'off'} />;
}
