import { routing } from "@/i18n/routing";
import { getTags } from "@/lib/content";
import { renderOG, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Tag";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getTags(locale).map(({ tag }) => ({ locale, id: tag })),
  );
}

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  return renderOG({
    title: `Tag: ${id}`,
    description:
      locale === "pt-br"
        ? `Posts com a tag: ${id}`
        : `Posts with the tag: ${id}`,
  });
}
