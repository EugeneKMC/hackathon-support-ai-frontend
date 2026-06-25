import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/shad-ui/field";
import { PhoneInput as ShadPhoneInput } from "@/components/shad-ui/phone-input";
import { FC } from "react";
import type { FieldError as FieldErrorType } from "react-hook-form";
import type { Country, Value } from "react-phone-number-input";
import { cn } from "@/lib/utils";

export type PhoneInputProps = {
  name?: string;
  value?: Value | string;
  onChange?: (value: Value) => void;
  defaultCountry?: Country;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  label?: string;
  description?: string;
  error?: FieldErrorType;
  className?: string;
  fieldClassName?: string;
  labelClassName?: string;
  descriptionClassName?: string;
  dataInvalid?: boolean;
  orientation?: "vertical" | "horizontal" | "responsive";
};

const PhoneInput: FC<PhoneInputProps> = ({
  label,
  error,
  description,
  fieldClassName,
  labelClassName,
  descriptionClassName,
  className,
  name,
  required,
  dataInvalid,
  orientation = "vertical",
  defaultCountry = "PH",
  ...props
}) => {
  return (
    <Field
      data-invalid={dataInvalid}
      className={cn(fieldClassName)}
      orientation={orientation}
    >
      {label && (
        <FieldLabel htmlFor={name} className={labelClassName}>
          {label}
          {required && <span className="text-primary">*</span>}
        </FieldLabel>
      )}

      <ShadPhoneInput
        name={name}
        defaultCountry={defaultCountry}
        international
        className={cn("w-full min-w-0", className)}
        {...props}
      />

      {description && !error && (
        <FieldDescription className={descriptionClassName}>
          {description}
        </FieldDescription>
      )}

      {error && <FieldError errors={[error]} />}
    </Field>
  );
};

export default PhoneInput;
