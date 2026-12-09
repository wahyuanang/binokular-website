import type { ComponentType } from "react";
import {
  Facebook,
  Instagram,
  MapPin,
  Music2,
  Phone,
  ArrowRight,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "./container";
import { ThreadsIcon } from "@/components/icons/threads-icon";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { Button } from "@/components/ui/button";
import { offices, socialLinks, type SocialPlatform } from "@/data/company";

const socialIcons: Record<SocialPlatform, ComponentType<{ className?: string; "aria-hidden"?: boolean }>> = {
  threads: ThreadsIcon,
  instagram: Instagram,
  facebook: Facebook,
  tiktok: Music2,
};

export async function Footer() {
  const t = await getTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden bg-palette-grey-normal pb-8 pt-12 text-white before:pointer-events-none before:absolute before:inset-x-0 before:bottom-0 before:-z-10 before:h-[72%] before:bg-[radial-gradient(ellipse_at_bottom,rgba(135,27,34,.54),transparent_72%)] sm:pb-8 sm:pt-20">
      <Container>
        <div className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-[1.08fr_1fr_1fr] lg:gap-6">
          <div className="md:col-span-2 lg:col-span-1">
            <a
              href="#home"
              className="inline-flex flex-wrap items-baseline gap-x-4 text-[30px] font-bold tracking-tight text-white"
            >
              Binokular{" "}
              <span className="text-lg font-medium text-primary">
                media monitoring
              </span>
            </a>
            <h2 className="mt-4 text-base font-semibold">
              PT. Binokular Media Utama
            </h2>
            <p className="mt-3 max-w-sm text-lg leading-5 text-white/65">
              {t("description")}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {socialLinks.map(({ platform, label, href }) => {
                const Icon = socialIcons[platform];
                return (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noreferrer"
                    className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/6 text-white transition-colors hover:bg-white/15"
                  >
                    <Icon className="size-4" aria-hidden={true} />
                  </a>
                );
              })}
            </div>
          </div>

          {offices.map((office) => (
            <address
              key={office.key}
              className="min-h-[334px] rounded-3xl border border-white/9 bg-[linear-gradient(180deg,rgba(255,255,255,.055),rgba(255,255,255,.025))] p-6 sm:p-7 not-italic backdrop-blur-sm"
            >
              <h3 className="text-lg font-semibold">
                {t(`${office.key}Office`)}
              </h3>
              <div className="mt-4 flex items-start gap-3 text-sm leading-5 text-white/65">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary text-white">
                  <MapPin
                    className="size-5 fill-white [&_circle]:fill-primary [&_circle]:stroke-primary"
                    aria-hidden="true"
                  />
                </span>
                <p>{office.address}</p>
              </div>
              <a
                href={office.phoneHref}
                className="mt-3 flex w-fit items-center gap-3 text-sm text-white transition-colors hover:text-white"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary text-white">
                  <Phone className="size-5 fill-current" aria-hidden="true" />
                </span>{" "}
                {office.phone}
              </a>
              {office.whatsapp ? (
                <a
                  href={office.whatsapp.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 flex items-center gap-3 text-sm text-white transition-colors hover:text-white"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary text-white">
                    <WhatsAppIcon className="size-6" />
                  </span>
                  {office.whatsapp.label}
                </a>
              ) : null}
              <Button
                asChild
                variant="outline-light"
                size="sm"
                className="mt-5 flex h-auto w-fit rounded-full border-white/25 px-4 py-2.5 text-xs hover:text-content-strong [&_svg]:size-3.5"
              >
                <a href={office.mapsHref} target="_blank" rel="noreferrer">
                  {t("maps")}{" "}
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </a>
              </Button>
            </address>
          ))}
        </div>
        <div className="mt-10 border-t border-white/15 pt-5 text-center text-xs text-white/55">
          <p>{t("copyright", { year })}</p>
        </div>
      </Container>
    </footer>
  );
}
