import { FORM_SIZE_CLASSNAME } from "@/constants/form-component-size";
import { FieldError } from "react-hook-form";

export type CustomFieldProps = {
  id: string;
  label?: string;
  description?: string;
  className?: string;
  fieldClassName?: string;
  descriptionClassName?: string;
  labelClassName?: string;
  dataInvalid?: boolean;
  error?: FieldError;
  required?: boolean;
  size?: keyof typeof FORM_SIZE_CLASSNAME;
  disabled?: boolean;
};

export type TabItems = {
  name: string;
  value: string;
  badgeCount?: number;
  // TODO: Remove this
  component?: React.ReactNode;
}[];

export type DialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export type SelectOption = {
  id: string;
  value: string | number;
  label: string;
};
