import { routing } from "@/i18n/routing";
import { renderOG, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Newsletter";

const titles: Record<string, { title: string; description: string }> = {
  en: {
    title: "Subscribe to my newsletter",
    description: "Get notified when I publish new articles.",
  },
  "pt-br": {
    title: "Inscreva-se na minha newsletter",
    description: "Seja notificado quando eu publicar novos artigos.",
  },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = titles[locale] ?? titles.en;
  return renderOG({ title: t.title, description: t.description });
}
