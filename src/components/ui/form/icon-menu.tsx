"use client";

import IconMenu, { IconMenuProps } from "@/components/ui/icon-menu";
import { Controller, useFormContext } from "react-hook-form";
import { FC } from "react";

export type FormIconMenuProps = Omit<IconMenuProps, "selected" | "onSelect"> & {
  name: string;
};

const FormIconMenu: FC<FormIconMenuProps> = ({ name, ...props }) => {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <IconMenu
          {...props}
          {...field}
          selected={field.value}
          onSelect={(value) => {
            if (!value) {
              field.onChange(undefined);
              return;
            }

            const selected = field.value as (string | number)[];

            if (selected && selected.includes(value)) {
              field.onChange(selected.filter((v) => v !== value));
            } else {
              field.onChange([...(selected || []), value]);
            }
          }}
        />
      )}
    />
  );
};

export default FormIconMenu;
