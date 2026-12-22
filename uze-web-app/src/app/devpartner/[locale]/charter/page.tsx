import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CharterBody from "@/components/charter-body";
import { CHARTER } from "@/lib/charter";
import { CONTENT, LOCALES, isLocale } from "@/lib/devpartner";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: CHARTER.title };
}

/** The Blockchain Project Loop charter, explained — the required
 *  first step of the developer introduction flow. Every developer,
 *  internal or external, blockchain or full-stack only, reads this
 *  page before contributing work. The canonical charter text lives
 *  in GSSMPS; this page is its explanation. The body is shared with
 *  the Learn2Launch appearance (Wonder model framing) via
 *  components/charter-body. */
export default async function DevPartnerCharterPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = CONTENT[locale];

  const CHARTER_TEXT_NOTE: Record<string, string> = {
    es: "El texto de la carta está en inglés, tal como fue presentado.",
    "pt-BR":
      "O texto da carta está em inglês, conforme o original apresentado.",
    "pt-PT":
      "O texto da carta está em inglês, conforme o original apresentado.",
  };
  const status =
    locale === "en"
      ? CHARTER.status
      : `${CHARTER.status} ${CHARTER_TEXT_NOTE[locale] ?? ""}`;

  return (
    <CharterBody
      kicker={CHARTER.kicker}
      h1={CHARTER.h1}
      status={status}
      back={{ href: `/devpartner/${locale}`, label: c.docs.back }}
    />
  );
}
