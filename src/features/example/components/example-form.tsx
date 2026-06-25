"use client";

import Form from "@/components/ui/form";
import FormInput from "@/components/ui/form/input";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  exampleFormSchema,
  ExampleFormSchema,
} from "@/features/example/schemas/example-form-schema";

const ExampleForm = () => {
  const form = useForm<ExampleFormSchema>({
    resolver: zodResolver(exampleFormSchema),
    defaultValues: {
      name: "",
      email: "",
    },
  });

  const onSubmit = (data: ExampleFormSchema) => {
    // A real submit would call a mutation authored by api-integrator.
    toast.success(`Submitted: ${data.name}`);
  };

  return (
    <Form
      formReturn={form}
      name="example-form"
      onSubmit={onSubmit}
      className="space-y-6"
    >
      <FormInput id="name" name="name" label="Name" required />
      <FormInput id="email" name="email" label="Email" required />
      <Button type="submit" className="w-full">
        Submit
      </Button>
    </Form>
  );
};

export default ExampleForm;
