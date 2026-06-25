"use client";

import { ShadToaster } from "@/components/shad-ui/sonner";
import { toast, type ToasterProps } from "sonner";

const Toaster = (props: ToasterProps) => {
  return (
    <ShadToaster
      position="top-right"
      richColors
      closeButton
      visibleToasts={4}
      {...props}
    />
  );
};

export { Toaster, toast };
