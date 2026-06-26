import { RiSparkling2Fill } from "react-icons/ri";

type Props = {
  interpretation?: string | null;
};

const AiInterpretationChip = ({ interpretation }: Props) => {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="inline-flex items-center gap-1 rounded-full bg-primary-100 px-3 py-1 text-xs font-medium text-primary">
        <RiSparkling2Fill className="size-3.5" aria-hidden />
        Interpreted by AI
      </span>
      {interpretation ? (
        <span className="text-xs text-foreground-200">{interpretation}</span>
      ) : null}
    </div>
  );
};

export default AiInterpretationChip;
