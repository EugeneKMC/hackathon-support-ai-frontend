import ShadDatePicker from "@/components/shad-ui/date-picker";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/shad-ui/field";
import { CustomFieldProps } from "@/types/component-types";
import { FC } from "react";
import { format } from "date-fns";
import { Matcher } from "react-day-picker";

export type DatePickerProps = CustomFieldProps & {
  name: string;
  value?: Date;
  onChange?: (date: string | undefined) => void;
  valueFormat?: string;
  disabledDates?: Matcher[];
  disabled?: boolean;
  captionLayout?: "dropdown" | "label" | "dropdown-months" | "dropdown-years";
};

const DatePicker: FC<DatePickerProps> = ({
  name,
  label,
  dataInvalid,
  fieldClassName,
  labelClassName,
  required,
  id,
  description,
  descriptionClassName,
  error,
  value,
  valueFormat = "MMMM dd, yyyy",
  onChange,
  disabledDates,
  disabled,
  captionLayout = "label",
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

      <ShadDatePicker
        id={id}
        name={name}
        value={value}
        onChange={(date) => {
          const value = date ? format(new Date(date), valueFormat) : undefined;
          onChange?.(value);
        }}
        disabledDates={disabledDates}
        disabled={disabled}
        captionLayout={captionLayout}
        {...props}
      />

      {description && (
        <FieldDescription className={descriptionClassName}>
          {description}
        </FieldDescription>
      )}

      {error && <FieldError errors={[error]} />}
    </Field>
  );
};

export default DatePicker;
