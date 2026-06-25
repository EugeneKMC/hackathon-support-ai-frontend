import { RiCustomerService2Fill } from "react-icons/ri";
import { cn } from "@/lib/utils";

type Props = {
  size?: "default" | "lg";
};

const AssistantAvatar = ({ size = "default" }: Props) => {
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary",
        size === "lg" ? "size-10" : "size-8",
      )}
      aria-hidden
    >
      <RiCustomerService2Fill className={size === "lg" ? "size-5" : "size-4"} />
    </span>
  );
};

export default AssistantAvatar;
