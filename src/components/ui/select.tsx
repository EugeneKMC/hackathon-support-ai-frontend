import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/shad-ui/field";
import {
  ShadSelect,
  ShadSelectContent,
  ShadSelectItem,
  ShadSelectTrigger,
  ShadSelectValue,
  type ShadSelectProps,
} from "@/components/shad-ui/select";
import { CustomFieldProps } from "@/types/component-types";
import { FC } from "react";

export type SelectProps = CustomFieldProps &
  Omit<ShadSelectProps, "id" | "name"> & {
    id?: string;
    name: string;
    options: {
      id: string | number;
      label: string;
      value: string | number | boolean;
      display?: React.ReactNode;
    }[];
    value: string | number | boolean;
    onChange: (value: string | number | boolean) => void;
  };

const Select: FC<SelectProps> = ({
  id,
  label,
  description,
  fieldClassName,
  labelClassName,
  descriptionClassName,
  dataInvalid,
  name,
  required,
  options,
  size,
  value,
  onChange,
  error,
  ...props
}) => {
  return (
    <Field data-invalid={dataInvalid} className={fieldClassName}>
      {label && (
        <FieldLabel htmlFor={id ?? name} className={labelClassName}>
          {label}
          {required && <span className="text-primary">*</span>}
        </FieldLabel>
      )}

      <ShadSelect
        value={value !== undefined && value !== null ? String(value) : ""}
        name={name}
        onValueChange={(newValue: string) => {
          const option = options.find((o) => o.value.toString() === newValue);

          onChange(option?.value ?? newValue);
        }}
        {...props}
      >
        <ShadSelectTrigger id={id} size={size}>
          <ShadSelectValue />
        </ShadSelectTrigger>
        <ShadSelectContent side="bottom" position="popper">
          {options.map((option) => (
            <ShadSelectItem
              id={option.id.toString()}
              key={option.id}
              value={option.value.toString()}
            >
              {option.display ?? option.label}
            </ShadSelectItem>
          ))}
        </ShadSelectContent>
      </ShadSelect>

      {description && (
        <FieldDescription className={descriptionClassName}>
          {description}
        </FieldDescription>
      )}

      {error && <FieldError errors={[error]} />}
    </Field>
  );
};

export default Select;
