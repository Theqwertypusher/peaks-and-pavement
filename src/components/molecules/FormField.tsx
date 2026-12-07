import Select from '@/components/atoms/Select';
import TextInput from '@/components/atoms/TextInput';

interface FormFieldProps {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'date';
  options?: string[];
  defaultValue?: string | undefined;
  autoComplete?: string;
  placeholder?: string;
  required?: boolean;
  multiline?: boolean;
  wide?: boolean;
  error?: string | undefined;
}

export default function FormField(props: FormFieldProps) {
  const id = `field-${props.name}`;
  const errorId = `${id}-error`;
  const control = {
    id,
    name: props.name,
    required: props.required ?? false,
    invalid: props.error !== undefined,
    describedBy: props.error ? errorId : undefined,
  };
  return (
    <div className={`flex flex-col gap-1${props.wide ? ' md:col-span-2' : ''}`}>
      <label htmlFor={id} className="font-display text-caps text-muted uppercase">
        {props.label}
      </label>
      {props.options ? (
        <Select {...control} options={props.options} defaultValue={props.defaultValue} />
      ) : (
        <TextInput
          {...control}
          type={props.type ?? 'text'}
          autoComplete={props.autoComplete ?? 'off'}
          placeholder={props.placeholder}
          multiline={props.multiline ?? false}
        />
      )}
      {props.error ? (
        <p id={errorId} className="text-body-sm text-danger">
          {props.error}
        </p>
      ) : null}
    </div>
  );
}
