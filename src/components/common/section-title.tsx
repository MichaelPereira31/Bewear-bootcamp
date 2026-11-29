import { cn } from "@/lib/utils";

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

const SectionTitle = ({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionTitleProps) => (
  <div
    className={cn(
      "mb-8 flex flex-col gap-2",
      align === "center" && "items-center text-center",
      className,
    )}
  >
    {eyebrow && (
      <span className="text-primary text-xs font-bold tracking-[0.2em] uppercase">
        {eyebrow}
      </span>
    )}
    <h2 className="font-display text-4xl font-bold md:text-5xl">{title}</h2>
    {description && (
      <p className="text-muted-foreground max-w-2xl text-sm md:text-base">
        {description}
      </p>
    )}
  </div>
);

export default SectionTitle;
