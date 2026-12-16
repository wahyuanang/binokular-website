import { SolutionEyebrow } from "./solution-eyebrow";

export function SolutionSectionHeading({
  eyebrow,
  title,
  description,
  large = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  large?: boolean;
}) {
  return (
    <header className="mx-auto max-w-3xl text-center">
      <SolutionEyebrow>{eyebrow}</SolutionEyebrow>
      <h2 className={`mt-4 whitespace-normal sm:whitespace-pre-line font-bold leading-tight tracking-tight text-brand-ink ${large ? "text-[28px] sm:text-5xl lg:text-[54px]" : "text-2xl sm:text-4xl"}`}>
        {title}
      </h2>
      <p className="mt-3 text-sm leading-6 sm:text-lg sm:leading-7 text-muted-foreground">
        {description}
      </p>
    </header>
  );
}
