"use client";

import TextArea, { TextAreaProps } from "@/components/ui/text-area";
import { FC, SyntheticEvent } from "react";
import { Controller, useFormContext } from "react-hook-form";

export type FormTextAreaProps = TextAreaProps & {
  name: string;
  onChange?: (value: string) => void;
};

const FormTextArea: FC<FormTextAreaProps> = ({
  name,
  onChange,
  ...props
}) => {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <TextArea
          {...field}
          {...props}
          name={name}
          value={field.value ?? ""}
          onChange={(e: SyntheticEvent) => {
            const value = (e.target as HTMLTextAreaElement).value;
            field.onChange(value);
            onChange?.(value);
          }}
          dataInvalid={fieldState.invalid}
          error={fieldState.error}
        />
      )}
    />
  );
};

export default FormTextArea;
