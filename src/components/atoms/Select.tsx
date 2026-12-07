import Icon from '@/components/atoms/Icon';
import { fieldClass } from '@/components/atoms/TextInput';

interface SelectProps {
  id: string;
  name: string;
  options: string[];
  defaultValue?: string | undefined;
  required?: boolean;
  describedBy?: string | undefined;
  invalid?: boolean;
}

export default function Select(props: SelectProps) {
  return (
    <div className="relative">
      <select
        id={props.id}
        name={props.name}
        required={props.required ?? false}
        defaultValue={props.defaultValue}
        aria-invalid={props.invalid ?? false}
        {...(props.describedBy ? { 'aria-describedby': props.describedBy } : {})}
        className={`${fieldClass} appearance-none pr-12`}
      >
        {props.options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <Icon
        name="chevron"
        className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-muted"
      />
    </div>
  );
}
