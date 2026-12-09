import { SolutionEyebrow } from "./solution-eyebrow";

export function SolutionSectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <header className="mx-auto max-w-3xl text-center">
      <SolutionEyebrow>{eyebrow}</SolutionEyebrow>
      <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3 text-lg leading-7 text-muted-foreground">
        {description}
      </p>
    </header>
  );
}
