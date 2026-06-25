"use client";

import { FormProvider, UseFormReturn } from "react-hook-form";
import { BaseSyntheticEvent } from "react";
import { FieldGroup } from "@/components/shad-ui/field";
// import FormInput from "./Input";
// import FormTextArea from "./TextArea";
// import FormComboBox from "./ComboBox";
// import FormFilters from "./filters";
// import FormRatingInput from "./Rating";
// import FormCheckbox from "./Checkbox";

// import FormDatePicker from "./date-picker";
// import FormSlider from "./slider";
// import FormTextEditor from "./text-editor";
// import FormTextAreaAutoSize from "./text-area-auto-size";

type Props = Omit<React.FormHTMLAttributes<HTMLFormElement>, "onSubmit"> & {
  children?: React.ReactNode;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  formReturn: UseFormReturn<any, object>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onSubmit?: (data: any, event?: BaseSyntheticEvent<object, any, any>) => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onError?: (errors: any, event?: BaseSyntheticEvent<object, any, any>) => void;
  name: string;
  wrapperClassName?: string;
};

const Form: React.FC<Props> = ({
  children,
  className,
  formReturn,
  onSubmit,
  onError,
  name,
  wrapperClassName,
}) => {
  const { handleSubmit } = formReturn;

  return (
    <FormProvider {...formReturn}>
      <form
        name={name}
        className={wrapperClassName}
        onSubmit={
          (onSubmit || onError) &&
          handleSubmit(
            (data, event) => {
              onSubmit?.(data, event);
            },
            (errors, event) => {
              onError?.(errors, event);
            },
          )
        }
      >
        <FieldGroup className={className}>{children}</FieldGroup>
      </form>
    </FormProvider>
  );
};

export default Form;

// export default Object.assign(Form, {
//   Input: FormInput,
//   TextArea: FormTextArea,
//   ComboBox: FormComboBox,
//   Filter: FormFilters,
//   Rating: FormRatingInput,
//   Checkbox: FormCheckbox,
//   DatePicker: FormDatePicker,
//   Slider: FormSlider,
//   TextEditor: FormTextEditor,
//   TextAreaAutoSize: FormTextAreaAutoSize,
// });
