import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/shad-ui/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/shad-ui/input-otp";
import { CustomFieldProps } from "@/types/component-types";
import { OTPInputProps } from "input-otp";

type Props = Omit<OTPInputProps, "maxLength"> &
  Omit<CustomFieldProps, "size"> & {
    length: number;
    label?: string;
  };

const OtpInput = ({
  id,
  length,
  dataInvalid,
  fieldClassName,
  label,
  className,
  labelClassName,
  required,
  name,
  value,
  description,
  descriptionClassName,
  onChange,
  onComplete,
  error,
}: Props) => {
  return (
    <Field data-invalid={dataInvalid} className={fieldClassName}>
      {label && (
        <FieldLabel htmlFor={id} className={labelClassName}>
          {label}
          {required && <span className="text-primary">*</span>}
        </FieldLabel>
      )}

      <InputOTP
        id={id}
        name={name}
        maxLength={length}
        value={value}
        onChange={onChange}
        className={className}
        onComplete={onComplete}
      >
        <InputOTPGroup>
          {Array.from({ length }).map((_, index) => (
            <InputOTPSlot key={index} index={index} />
          ))}
        </InputOTPGroup>
      </InputOTP>

      {description && (
        <FieldDescription className={descriptionClassName}>
          {description}
        </FieldDescription>
      )}

      {error && <FieldError errors={[error]} />}
    </Field>
  );
};

export default OtpInput;
