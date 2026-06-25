"use client";

import OtpInput from "@/components/ui/otp-input";
import { CustomFieldProps } from "@/types/component-types";
import { OTPInputProps } from "input-otp";
import { Controller, useFormContext } from "react-hook-form";

type Props = Omit<OTPInputProps, "maxLength"> &
  CustomFieldProps & {
    name: string;
    length: number;
    onComplete?: () => void;
  };

const FormOtpInput = ({ name, length, id, onComplete, ...props }: Props) => {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        return (
          <OtpInput
            {...field}
            {...props}
            id={id}
            name={name}
            length={length}
            dataInvalid={fieldState.invalid}
            fieldClassName="mx-auto w-fit"
            onComplete={onComplete}
            error={fieldState.error}
          />
        );
      }}
    />
  );
};

export default FormOtpInput;
