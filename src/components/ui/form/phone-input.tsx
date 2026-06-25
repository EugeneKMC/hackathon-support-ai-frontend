"use client";

import PhoneInput, { PhoneInputProps } from "@/components/ui/phone-input";
import { FC } from "react";
import { Controller, useFormContext } from "react-hook-form";
import type { Value } from "react-phone-number-input";

export type FormPhoneInputProps = Omit<PhoneInputProps, "value" | "onChange"> & {
  name: string;
  onChange?: (value: Value) => void;
};

const FormPhoneInput: FC<FormPhoneInputProps> = ({
  name,
  label,
  placeholder,
  onChange,
  ...props
}) => {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <PhoneInput
          {...props}
          name={field.name}
          value={(field.value ?? "") as Value | string}
          label={label}
          placeholder={placeholder ?? label}
          dataInvalid={fieldState.invalid}
          error={fieldState.error}
          onChange={(value) => {
            field.onChange(value);
            onChange?.(value);
          }}
        />
      )}
    />
  );
};

export default FormPhoneInput;
