"use client";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/shad-ui/field";
import { ShadInput } from "@/components/shad-ui/input";
import { FC, useEffect, useRef, useState } from "react";
import type { FieldError as FieldErrorType } from "react-hook-form";
import { IoTrashOutline } from "react-icons/io5";
import { cn } from "@/lib/utils";
import { InputProps } from "@/components/ui/input";
import { IoCloudUpload } from "react-icons/io5";
import FileButton from "@/components/ui/file-button";
import { uploadFile, DocumentUploadResponse } from "@/lib/upload";

export type InitialFile = {
  id: number;
  name: string;
  url?: string;
};

type UploadValueItem = File | object;

type UploadProps = InputProps & {
  maxFileSize?: number;
  accept?: string;
  multiple?: boolean;
  value?: File | UploadValueItem[] | string | null;
  onChange?: (value: UploadValueItem[] | string | null) => void;
  onDelete?: (file: File, index: number) => void;
  onUpload?: (response: DocumentUploadResponse) => void;
  maxFiles?: number;
  uploadUrl?: string;
  uploadedFileName?: string;
  initialFiles?: InitialFile[];
  onDeleteInitial?: (file: InitialFile) => void;
};

const Upload: FC<UploadProps> = ({
  label,
  error,
  description,
  fieldClassName,
  labelClassName,
  descriptionClassName,
  name,
  required,
  dataInvalid,
  maxFileSize = 5 * 1024 * 1024,
  accept,
  multiple = false,
  value,
  onChange,
  onDelete,
  onUpload,
  maxFiles,
  uploadUrl,
  uploadedFileName,
  initialFiles,
  onDeleteInitial,
  ...props
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileSizeError, setFileSizeError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  // For uploadUrl mode the form value becomes a string (documentId), so we
  // track the locally-picked file ourselves to drive the preview UI.
  const [pickedFile, setPickedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!pickedFile) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(pickedFile);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [pickedFile]);

  const validateFileSize = (file: File): boolean => {
    return file.size <= maxFileSize;
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);

    setFileSizeError(null);

    if (files.length === 0) return;

    const invalidFiles = files.filter((f) => !validateFileSize(f));

    if (invalidFiles.length > 0) {
      const maxSizeMB = (maxFileSize / (1024 * 1024)).toFixed(0);
      setFileSizeError(
        `File "${invalidFiles[0].name}" exceeds ${maxSizeMB}MB limit`,
      );
      return;
    }

    // If uploadUrl is provided, upload the file
    if (uploadUrl) {
      setPickedFile(files[0]);
      setIsUploading(true);
      try {
        const response = await uploadFile(files[0], uploadUrl);
        onUpload?.(response);
      } catch {
        setFileSizeError("Failed to upload file");
        setPickedFile(null);
      } finally {
        setIsUploading(false);
      }
    } else {
      // Original behavior without upload — preserve non-File items (e.g., existing doc records)
      const currentItems: UploadValueItem[] = Array.isArray(value)
        ? value
        : value instanceof File
          ? [value]
          : [];
      const currentFileCount = currentItems.filter(
        (f) => f instanceof File,
      ).length;
      let newItems: UploadValueItem[];

      if (multiple) {
        if (maxFiles && currentFileCount + files.length > maxFiles) {
          setFileSizeError(`Maximum ${maxFiles} files allowed`);
          return;
        }
        newItems = [...currentItems, ...files];
      } else {
        newItems = files;
      }

      onChange?.(newItems);
    }

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const handleDelete = (index: number) => {
    setFileSizeError(null);
    setPickedFile(null);

    if (Array.isArray(value)) {
      const fileItems = value.filter((f): f is File => f instanceof File);
      const nonFileItems = value.filter((f) => !(f instanceof File));
      fileItems.splice(index, 1);
      onChange?.([...nonFileItems, ...fileItems]);
    } else {
      onChange?.(null);
    }

    onDelete?.(null as unknown as File, index);
  };

  const handleButtonClick = () => {
    inputRef.current?.click();
  };

  // Determine display files (File instances only — non-File items render via initialFiles)
  const displayFiles: { name: string; size: number }[] = pickedFile
    ? [{ name: pickedFile.name, size: pickedFile.size }]
    : uploadedFileName && typeof value === "string"
      ? [{ name: uploadedFileName, size: 0 }]
      : Array.isArray(value)
        ? value.filter((f): f is File => f instanceof File)
        : value instanceof File
          ? [value]
          : [];

  const initialDisplayFiles = initialFiles ?? [];
  const hasFiles = displayFiles.length > 0 || initialDisplayFiles.length > 0;
  const uploadText = isUploading ? "Uploading..." : multiple ? "Upload Files" : "Choose File";

  const showImagePreview =
    !multiple &&
    previewUrl !== null &&
    pickedFile?.type.startsWith("image/") === true;

  return (
    <Field data-invalid={dataInvalid} className={cn(fieldClassName)}>
      {label && (
        <FieldLabel htmlFor={name} className={labelClassName}>
          {label}
          {required && <span className="text-primary">*</span>}
        </FieldLabel>
      )}

      {showImagePreview ? (
        <div
          className={cn(
            "border-border/60 group relative h-44 overflow-hidden rounded-xl border bg-foreground/5 transition-colors",
            dataInvalid && "border-destructive",
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={previewUrl ?? ""}
            alt={pickedFile?.name ?? "Uploaded preview"}
            className="block h-full w-full object-contain"
          />
          {isUploading && (
            <div className="absolute inset-0 flex items-center justify-center bg-foreground/50 backdrop-blur-sm">
              <span className="text-sm font-semibold text-background">
                Uploading…
              </span>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-foreground/70 to-transparent px-3 py-2.5">
            <p className="truncate text-xs font-medium text-background">
              {pickedFile?.name}
            </p>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={handleButtonClick}
                disabled={isUploading}
                className="rounded-md bg-background/10 px-2.5 py-1 text-xs font-medium text-background backdrop-blur-sm transition-colors hover:bg-background/20 disabled:opacity-50"
              >
                Change
              </button>
              <button
                type="button"
                onClick={() => handleDelete(0)}
                disabled={isUploading}
                className="rounded-md bg-background/10 p-1.5 text-background backdrop-blur-sm transition-colors hover:bg-destructive disabled:opacity-50"
                aria-label="Remove file"
              >
                <IoTrashOutline className="size-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleButtonClick}
          disabled={isUploading}
          className={cn(
            "group flex h-44 w-full cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-border/60 bg-foreground/5 px-4 transition-colors",
            "hover:border-primary/40 hover:bg-foreground/10",
            "focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
            dataInvalid && "border-destructive",
            isUploading && "cursor-not-allowed opacity-50",
          )}
        >
          <div className="flex flex-col items-center gap-2">
            <span
              className={cn(
                "flex size-11 items-center justify-center rounded-full bg-foreground/10 text-foreground-300 transition-colors",
                "group-hover:bg-primary/15 group-hover:text-primary",
              )}
            >
              <IoCloudUpload className="size-5" />
            </span>
            <p className="text-sm font-semibold text-foreground">{uploadText}</p>
            <p className="text-foreground-300 text-xs">PDF, JPG, PNG</p>
          </div>
        </button>
      )}

      <ShadInput
        ref={inputRef}
        hidden
        name={name}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleFileChange}
        {...props}
      />

      {hasFiles && !showImagePreview && (
        <div className="mt-1 space-y-2">
          {initialDisplayFiles.map((file) => (
            <FileButton
              key={`initial-${file.id}`}
              name={file.name}
              onClick={
                file.url ? () => window.open(file.url, "_blank") : undefined
              }
              onDelete={
                onDeleteInitial ? () => onDeleteInitial(file) : undefined
              }
            />
          ))}
          {displayFiles.map((file, index) => (
            <FileButton
              key={index}
              name={file.name}
              size={file.size}
              onDelete={() => handleDelete(index)}
            />
          ))}
        </div>
      )}

      {description && !(error || fileSizeError) && (
        <FieldDescription className={descriptionClassName}>
          {description}
        </FieldDescription>
      )}

      {(error || fileSizeError) && (
        <FieldError
          errors={[error || fileSizeError].filter(Boolean) as FieldErrorType[]}
        />
      )}
    </Field>
  );
};

export default Upload;
