import {Container} from '@/components/layout/container';

type PageScaffoldProps = {
  eyebrow: string;
  title: string;
  description: string;
};

/** Shared starting point for pages whose final content is still being prepared. */
export function PageScaffold({eyebrow, title, description}: PageScaffoldProps) {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
          <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-6xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-foreground/70">{description}</p>
        </div>
      </Container>
    </section>
  );
}
