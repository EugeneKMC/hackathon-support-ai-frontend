"use client";

import Input, { InputProps } from "@/components/ui/input";
import { FC, FormEvent, useEffect, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";

const DEBOUNCE_MS = 500;

const applyMask = (value: string, mask: string): string => {
  const maskChars = mask.split("");
  const valueChars = value.split("");

  const extracted: string[] = [];
  let valueIndex = 0;

  for (let i = 0; i < maskChars.length && valueIndex < valueChars.length; i++) {
    const maskChar = maskChars[i];
    const char = valueChars[valueIndex];

    if (maskChar === "X") {
      if (/[a-zA-Z0-9]/.test(char)) {
        extracted.push(char);
        valueIndex++;
      } else {
        valueIndex++;
        i--;
      }
    } else if (maskChar === "#") {
      if (/\d/.test(char)) {
        extracted.push(char);
        valueIndex++;
      } else {
        valueIndex++;
        i--;
      }
    } else if (char === maskChar) {
      extracted.push(char);
      valueIndex++;
    } else {
      extracted.push(maskChar);
    }
  }

  return extracted.join("");
};

export type FormInputProps = InputProps & {
  name: string;
  debounce?: boolean;
  onChange?: (value: string | FormEvent<HTMLDivElement>) => void;
  format?: string;
  parse?: (value: string) => string;
};

type ControllerInputProps = FormInputProps & {
  field: { name: string; value: string; onChange: (value: string) => void };
  fieldState: { invalid: boolean; error?: FormInputProps["error"] };
};

const ControllerInput: FC<ControllerInputProps> = ({
  onChange,
  field,
  fieldState,
  debounce = false,
  placeholder,
  label,
  format,
  parse,
  ...props
}) => {
  const [displayValue, setDisplayValue] = useState(field.value ?? "");

  useEffect(() => {
    const formatted = format
      ? applyMask(field.value ?? "", format)
      : (field.value ?? "");
    setDisplayValue(formatted);
  }, [field.value, format]);

  useEffect(() => {
    if (!debounce) {
      return;
    }

    const storedValue = parse ? parse(displayValue) : displayValue;
    const timeout = setTimeout(() => field.onChange(storedValue), DEBOUNCE_MS);
    return () => clearTimeout(timeout);
  }, [displayValue, debounce, parse]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;

    if (format) {
      value = applyMask(value, format);
    }

    const storedValue = parse ? parse(value) : value;
    onChange?.(value);
    setDisplayValue(value);
    if (!debounce) field.onChange(storedValue);
  };

  return (
    <Input
      {...props}
      {...field}
      name={field.name}
      value={displayValue}
      label={label}
      placeholder={placeholder ?? label}
      data-invalid={fieldState.invalid}
      aria-invalid={fieldState.invalid}
      error={fieldState.error}
      onChange={handleChange}
    />
  );
};

const FormInput: FC<FormInputProps> = ({
  name,
  placeholder,
  label,
  debounce,
  onChange,
  format,
  parse,
  ...props
}) => {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <ControllerInput
          field={field}
          fieldState={fieldState}
          name={name}
          label={label}
          placeholder={placeholder}
          debounce={debounce}
          format={format}
          parse={parse}
          onChange={(value) => {
            onChange?.(value);
            field.onChange(value);
          }}
          {...props}
        />
      )}
    />
  );
};

export default FormInput;
