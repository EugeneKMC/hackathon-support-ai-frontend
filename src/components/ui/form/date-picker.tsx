"use client";

import DatePicker, { DatePickerProps } from "@/components/ui/date-picker";
import { Controller, useFormContext } from "react-hook-form";
import { FC } from "react";

export type FormDatePickerProps = DatePickerProps & {
  name: string;
};

const FormDatePicker: FC<FormDatePickerProps> = ({ name, id, ...props }) => {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        return (
          <DatePicker
            {...field}
            {...props}
            id={id}
            name={name}
            dataInvalid={fieldState.invalid}
            error={fieldState.error}
            value={field.value}
          />
        );
      }}
    />
  );
};

export default FormDatePicker;
