import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/shad-ui/field";
import { ShadInput, type ShadInputProps } from "@/components/shad-ui/input";
import { FC } from "react";
import type { FieldError as FieldErrorType } from "react-hook-form";
import { cn } from "@/lib/utils";

export type InputProps = React.ComponentProps<typeof Field> &
  ShadInputProps & {
    label?: string;
    description?: string;
    fieldClassName?: string;
    labelClassName?: string;
    descriptionClassName?: string;
    dataInvalid?: boolean;
    error?: FieldErrorType;
    orientation?: "vertical" | "horizontal" | "responsive";
  };

const Input: FC<InputProps> = ({
  label,
  error,
  description,
  fieldClassName,
  labelClassName,
  descriptionClassName,
  name,
  required,
  dataInvalid,
  orientation = "vertical",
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

      <ShadInput name={name} {...props} />

      {description && (
        <FieldDescription className={descriptionClassName}>
          {description}
        </FieldDescription>
      )}

      {error && <FieldError errors={[error]} />}
    </Field>
  );
};

export default Input;
