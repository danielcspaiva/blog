import { join } from "node:path";
import Image from "next/image";
import sharp from "sharp";

// Body images referenced from markdown (![](../media/x.png)) are copied by Velite
// to /static/<hash>.<ext> and their URLs rewritten. Posts are prerendered, so the
// dimensions are read from the file at build time and next/image can serve a
// resized version without layout shift.
export async function MdxImage({
  src,
  alt = "",
  title,
}: React.ImgHTMLAttributes<HTMLImageElement>) {
  if (typeof src !== "string") return null;
  if (!src.startsWith("/static/")) {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img src={src} alt={alt} title={title} loading="lazy" decoding="async" />
    );
  }

  const { width, height } = await sharp(
    join(process.cwd(), "public", "static", src.slice("/static/".length)),
  ).metadata();

  return (
    <Image
      src={src}
      alt={alt}
      title={title}
      width={width}
      height={height}
      sizes="(min-width: 680px) 616px, 100vw"
    />
  );
}
