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
      <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#35100f] sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3 text-base leading-6 text-primary">{description}</p>
    </header>
  );
}
