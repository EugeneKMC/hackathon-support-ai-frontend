"use client";

import { FC } from "react";
import Select, { SelectProps } from "@/components/ui/select";
import { Controller, useFormContext } from "react-hook-form";

const FormSelect: FC<
  Omit<SelectProps, "value" | "onChange"> & {
    name: string;
    onChange?: (value: string | number | boolean) => void;
  }
> = ({ name, id, onChange, ...props }) => {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        return (
          <Select
            {...field}
            {...props}
            id={id}
            name={name}
            value={field.value}
            onChange={(value) => {
              field.onChange(value);
              onChange?.(value);
            }}
            dataInvalid={fieldState.invalid}
            error={fieldState.error}
          />
        );
      }}
    />
  );
};

export default FormSelect;
