import {
  Facebook,
  Instagram,
  Linkedin,
  MapPin,
  Music2,
  Phone,
  ArrowRight,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "./container";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

const offices = [
  {
    key: "jakarta",
    address:
      "Jalan H. Nudin No. 60, RT 005 RW 03, Lebak Bulus, Cilandak, Jakarta Selatan 12440.",
    phone: "(021) 227 68255",
    phoneLink: "tel:+622122768255",
  },
  {
    key: "yogyakarta",
    address:
      "Jalan Matraman Ringinsari, RT 01 RW 49, Maguwoharjo, Depok, Sleman, Yogyakarta.",
    phone: "(0274) 433 3958",
    phoneLink: "tel:+622744333958",
  },
];

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/", Icon: Linkedin },
  { label: "Instagram", href: "https://www.instagram.com/", Icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/", Icon: Facebook },
  { label: "TikTok", href: "https://www.tiktok.com/", Icon: Music2 },
];

export async function Footer() {
  const t = await getTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden bg-[#171517] pb-8 pt-12 text-white before:pointer-events-none before:absolute before:inset-x-0 before:bottom-0 before:-z-10 before:h-[72%] before:bg-[radial-gradient(ellipse_at_bottom,rgba(135,27,34,.54),transparent_72%)] sm:pb-8 sm:pt-20">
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
            <p className="mt-3 max-w-sm text-sm leading-5 text-white/65">
              {t("description")}
            </p>
          </div>

          {offices.map((office) => (
            <address
              key={office.key}
              className="min-h-[334px] rounded-3xl border border-white/9 bg-[linear-gradient(180deg,rgba(255,255,255,.055),rgba(255,255,255,.025))] p-6 sm:p-7 not-italic backdrop-blur-sm"
            >
              <h3 className="text-lg font-semibold">
                {t(`${office.key}Office`)}
              </h3>
              <div className="mt-4 flex items-start gap-4 text-sm leading-5 text-white/65">
                <span className="grid size-12 shrink-0 place-items-center rounded-[10px] bg-primary text-white">
                  <MapPin
                    className="size-6 fill-white [&_circle]:fill-primary [&_circle]:stroke-primary"
                    aria-hidden="true"
                  />
                </span>
                <p>{office.address}</p>
              </div>
              <a
                href={office.phoneLink}
                className="mt-3 flex w-fit items-center gap-4 text-sm text-white transition-colors hover:text-white"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-[10px] bg-primary text-white">
                  <Phone className="size-6 fill-current" aria-hidden="true" />
                </span>{" "}
                {office.phone}
              </a>
              {office.key === "jakarta" ? (
                <a
                  href="https://wa.me/6281225118856"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 flex items-center gap-4 text-sm text-white transition-colors hover:text-white"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-[10px] bg-primary text-white">
                    <WhatsAppIcon className="size-7" />
                  </span>
                  0812 2511 8856
                </a>
              ) : null}
              <a
                href="https://maps.google.com/"
                target="_blank"
                rel="noreferrer"
                className="mt-5 flex w-fit items-center gap-2 rounded-full border border-white/25 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-white hover:text-[#29272a]"
              >
                {t("maps")}{" "}
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </a>
            </address>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-xs text-white/55">
          <p>{t("copyright", { year })}</p>
          <div className="flex gap-2.5">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/6 text-white transition-colors hover:bg-white/15"
              >
                <Icon className="size-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
