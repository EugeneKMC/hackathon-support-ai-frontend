import {
  ShadAvatar,
  ShadAvatarFallback,
  ShadAvatarImage,
} from "@/components/shad-ui/avatar";
import { FC } from "react";

type Props = {
  src: string;
  alt: string;
  fallback: string;
  size?: "default" | "sm" | "lg" | "xl";
};

const Avatar: FC<Props> = ({ src, alt, fallback, size = "default" }) => {
  return (
    <ShadAvatar size={size}>
      <ShadAvatarImage src={src} alt={alt} />
      <ShadAvatarFallback className="text-foreground font-semibold">
        {fallback}
      </ShadAvatarFallback>
    </ShadAvatar>
  );
};

export default Avatar;
