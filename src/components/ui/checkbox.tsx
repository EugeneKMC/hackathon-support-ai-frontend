import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/shad-ui/field";
import { ShadCheckbox } from "@/components/shad-ui/checkbox";
import type { FieldError as FieldErrorType } from "react-hook-form";
import { FC } from "react";
import { cn } from "@/lib/utils";

export type CheckboxProps = Omit<
  React.ComponentProps<typeof Field>,
  "value" | "onChange"
> &
  Omit<
    React.ComponentProps<typeof ShadCheckbox>,
    "checked" | "onCheckedChange" | "value" | "onChange"
  > & {
    label?: string;
    description?: string;
    fieldClassName?: string;
    labelClassName?: string;
    descriptionClassName?: string;
    dataInvalid?: boolean;
    error?: FieldErrorType;
    orientation?: "vertical" | "horizontal" | "responsive";
    required?: boolean;
    name: string;
    value?: boolean;
    onChange?: (value: boolean) => void;
  };

const Checkbox: FC<CheckboxProps> = ({
  name,
  label,
  error,
  description,
  fieldClassName,
  labelClassName,
  descriptionClassName,
  dataInvalid,
  orientation = "vertical",
  required,
  value,
  onChange,
  ...props
}) => {
  const isHorizontal = orientation === "horizontal";

  const handleCheckedChange = (checked: boolean | "indeterminate") => {
    onChange?.(checked === true);
  };

  return (
    <Field
      data-invalid={dataInvalid}
      className={cn(fieldClassName)}
      orientation={orientation}
    >
      {isHorizontal ? (
        <label
          htmlFor={name}
          className={cn("flex cursor-pointer items-center gap-3", labelClassName)}
        >
          <ShadCheckbox
            name={name}
            checked={value}
            onCheckedChange={handleCheckedChange}
            {...props}
          />
          <span className="text-base font-medium">
            {label}
            {required && <span className="text-primary">*</span>}
          </span>
        </label>
      ) : (
        <>
          {label && (
            <FieldLabel htmlFor={name} className={labelClassName}>
              {label}
              {required && <span className="text-primary">*</span>}
            </FieldLabel>
          )}
          <ShadCheckbox
            name={name}
            checked={value}
            onCheckedChange={handleCheckedChange}
            {...props}
          />
        </>
      )}

      {description && (
        <FieldDescription className={descriptionClassName}>
          {description}
        </FieldDescription>
      )}

      {error && <FieldError errors={[error]} />}
    </Field>
  );
};

export default Checkbox;
