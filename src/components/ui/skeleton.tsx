import { cn } from "@/lib/utils";

type Props = React.ComponentProps<"div">;

const Skeleton = ({ className, ...props }: Props) => {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  );
};

export default Skeleton;
