"use client";

import SignaturePad from "@/components/ui/signature-pad";
import { FC } from "react";
import { Controller, useFormContext } from "react-hook-form";

type SignaturePadProps = React.ComponentProps<typeof SignaturePad>;

type FormSignaturePadProps = Omit<SignaturePadProps, "value" | "onChange"> & {
  name: string;
  onChange?: (signature: string | null) => void;
};

const FormSignaturePad: FC<FormSignaturePadProps> = ({
  name,
  id,
  onChange,
  ...props
}) => {
  const { control, clearErrors } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const handleSignatureChange = (signature: string | null) => {
          field.onChange(signature);
          onChange?.(signature);

          // Clear error when a valid signature is added
          if (signature) {
            clearErrors(name);
          }
        };

        return (
          <SignaturePad
            {...props}
            id={id}
            name={name}
            value={field.value ?? null}
            onChange={handleSignatureChange}
            dataInvalid={fieldState.invalid}
            error={fieldState.error}
          />
        );
      }}
    />
  );
};

export default FormSignaturePad;
