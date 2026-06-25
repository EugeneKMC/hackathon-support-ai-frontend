"use client";

import Upload from "@/components/ui/upload";
import { FC } from "react";
import { Controller, useFormContext } from "react-hook-form";

type UploadProps = React.ComponentProps<typeof Upload>;

type FormUploadProps = Omit<UploadProps, "value" | "onChange"> & {
  name: string;
  onChange?: (files: File[]) => void;
};

const FormUpload: FC<FormUploadProps> = ({
  name,
  id,
  onChange,
  onUpload,
  onDelete,
  ...props
}) => {
  const { control, clearErrors } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const handleFilesChange = (files: File[]) => {
          field.onChange(files);
          onChange?.(files);

          // Clear error when files are added
          if (files.length > 0) {
            clearErrors(name);
          }
        };

        return (
          <Upload
            {...props}
            id={id}
            name={name}
            value={field.value ?? []}
            onChange={handleFilesChange as UploadProps["onChange"]}
            onUpload={onUpload}
            onDelete={onDelete}
            dataInvalid={fieldState.invalid}
            error={fieldState.error}
          />
        );
      }}
    />
  );
};

export default FormUpload;
