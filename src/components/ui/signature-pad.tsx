"use client";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/shad-ui/field";
import { FC, useRef, useEffect, useCallback, useState } from "react";
import type { FieldError as FieldErrorType } from "react-hook-form";
import { cn } from "@/lib/utils";
import SignatureCanvas from "react-signature-canvas";
import { Button } from "@/components/ui/button";
import { MdClear, MdUndo, MdUpload, MdDraw } from "react-icons/md";
import { IoTrashOutline } from "react-icons/io5";
import { ShadInput } from "@/components/shad-ui/input";

type SignaturePadProps = {
  id?: string;
  label?: string;
  error?: FieldErrorType;
  description?: string;
  fieldClassName?: string;
  labelClassName?: string;
  descriptionClassName?: string;
  name?: string;
  required?: boolean;
  dataInvalid?: boolean;
  value?: string | null;
  onChange?: (signature: string | null) => void;
  penColor?: string;
  backgroundColor?: string;
  canvasHeight?: number | string;
  disabled?: boolean;
  accept?: string;
};

const SignaturePad: FC<SignaturePadProps> = ({
  id,
  label,
  error,
  description,
  fieldClassName,
  labelClassName,
  descriptionClassName,
  name,
  required,
  dataInvalid,
  value,
  onChange,
  penColor = "black",
  backgroundColor = "transparent",
  canvasHeight = 150,
  disabled = false,
  accept = "image/*",
}) => {
  const sigCanvas = useRef<SignatureCanvas>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isSigning, setIsSigning] = useState(false);
  // Tracking uploads separately lets us render them as a plain <img>
  // (object-contain) instead of painting onto the SignatureCanvas, which
  // stretched images regardless of fromDataURL options.
  const [uploadedDataUrl, setUploadedDataUrl] = useState<string | null>(null);

  const handleClear = () => {
    sigCanvas.current?.clear();
    setIsSigning(false);
    setUploadedDataUrl(null);
    onChange?.(null);
  };

  const handleUndo = () => {
    const data = sigCanvas.current?.toData();
    if (data && data.length > 0) {
      data.pop();
      sigCanvas.current?.fromData(data);
      const newValue = sigCanvas.current?.toDataURL() || null;
      onChange?.(newValue);
    }
  };

  const handleEnd = useCallback(() => {
    if (sigCanvas.current) {
      const isEmpty = sigCanvas.current.isEmpty();
      const signatureValue = isEmpty ? null : sigCanvas.current.toDataURL();
      onChange?.(signatureValue);
    }
  }, [onChange]);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      if (!base64) return;
      // Reset any in-progress drawing so the canvas underneath stays clean.
      sigCanvas.current?.clear();
      setIsSigning(false);
      setUploadedDataUrl(base64);
      onChange?.(base64);
    };
    reader.readAsDataURL(file);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Load existing signature value (drawing rehydration)
  useEffect(() => {
    if (value && sigCanvas.current && !uploadedDataUrl) {
      const isEmpty = sigCanvas.current.isEmpty();
      if (isEmpty) {
        sigCanvas.current.fromDataURL(value);
      }
    }
  }, [value, uploadedDataUrl]);

  const showUploaded = uploadedDataUrl !== null;
  const isEmpty = !showUploaded && (!value || sigCanvas.current?.isEmpty());

  return (
    <Field data-invalid={dataInvalid} className={cn(fieldClassName)}>
      {label && (
        <FieldLabel htmlFor={id || name} className={labelClassName}>
          {label}
          {required && <span className="text-primary">*</span>}
        </FieldLabel>
      )}

      <div
        className={cn(
          "border-input/80 group relative rounded-lg border-2",
          disabled && "pointer-events-none opacity-50",
          dataInvalid && "border-destructive",
        )}
      >
        <SignatureCanvas
          ref={sigCanvas}
          penColor={penColor}
          canvasProps={{
            className: "w-full rounded-lg",
            style: {
              height:
                typeof canvasHeight === "number"
                  ? `${canvasHeight}px`
                  : canvasHeight,
              backgroundColor,
            },
          }}
          onEnd={handleEnd}
          clearOnResize={false}
        />

        {showUploaded && (
          <div className="absolute inset-0 overflow-hidden rounded-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={uploadedDataUrl ?? ""}
              alt="Uploaded signature"
              className="block h-full w-full object-contain"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-foreground/70 to-transparent px-3 py-2">
              <p className="truncate text-xs font-medium text-background">
                Uploaded signature
              </p>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleUploadClick}
                  disabled={disabled}
                  className="rounded-md bg-background/10 px-2.5 py-1 text-xs font-medium text-background backdrop-blur-sm transition-colors hover:bg-background/20 disabled:opacity-50"
                >
                  Change
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  disabled={disabled}
                  className="hover:bg-destructive rounded-md bg-background/10 p-1.5 text-background backdrop-blur-sm transition-colors disabled:opacity-50"
                  aria-label="Remove signature"
                >
                  <IoTrashOutline className="size-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {!showUploaded && isEmpty && !isSigning && (
          <div className="absolute inset-0 flex gap-x-2 rounded-lg p-3">
            <button
              type="button"
              onClick={handleUploadClick}
              disabled={disabled}
              className="hover:bg-muted/50 flex flex-1 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg py-4 transition-all duration-200"
            >
              <MdUpload className="text-muted-foreground size-8" />
              <span className="text-foreground text-sm font-medium">
                Upload
              </span>
              <span className="text-muted-foreground max-w-32 text-center text-xs leading-tight">
                Have a signature file? Upload it here
              </span>
            </button>
            <div className="bg-border my-2 w-px" />
            <button
              type="button"
              onClick={() => setIsSigning(true)}
              disabled={disabled}
              className="hover:bg-muted/50 flex flex-1 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg py-4 transition-all duration-200"
            >
              <MdDraw className="text-muted-foreground size-8" />
              <span className="text-foreground text-sm font-medium">Sign</span>
              <span className="text-muted-foreground max-w-32 text-center text-xs leading-tight">
                Draw your signature directly on screen
              </span>
            </button>
          </div>
        )}

        {!showUploaded && (isSigning || !isEmpty) && (
          <div className="absolute top-2 right-2 flex gap-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleUndo}
              disabled={disabled || isEmpty}
              className="bg-background/80 backdrop-blur-sm"
            >
              <MdUndo className="size-4" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleClear}
              disabled={disabled}
              className="bg-background/80 backdrop-blur-sm"
            >
              <MdClear className="size-4" />
            </Button>
          </div>
        )}
      </div>

      <ShadInput
        ref={fileInputRef}
        id={id || name || "signature-upload"}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        className="hidden"
      />

      {description && (
        <FieldDescription className={descriptionClassName}>
          {description}
        </FieldDescription>
      )}

      {error && <FieldError errors={[error]} />}
    </Field>
  );
};

export default SignaturePad;
