import Checkbox, { CheckboxProps } from "@/components/ui/checkbox";
import { CustomFieldProps } from "@/types/component-types";
import { FC } from "react";
import { Controller, useFormContext } from "react-hook-form";

type Props = CheckboxProps & CustomFieldProps;

const FormCheckbox: FC<Props> = ({
  name,
  label,
  description,
  fieldClassName,
  labelClassName,
  descriptionClassName,
  required,
  ...props
}) => {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        return (
          <Checkbox
            {...field}
            {...props}
            label={label}
            description={description}
            fieldClassName={fieldClassName}
            labelClassName={labelClassName}
            descriptionClassName={descriptionClassName}
            required={required}
            dataInvalid={fieldState.invalid}
            error={fieldState.error}
          />
        );
      }}
    />
  );
};

export default FormCheckbox;
