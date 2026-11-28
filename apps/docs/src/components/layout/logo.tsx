import Image from "next/image";
import Link from "next/link";

/** The logo image on its own, for use inside a link that already exists. */
export function LogoMark({
  size = 22,
  alt = "PatternBase",
}: {
  size?: number;
  alt?: string;
}) {
  return (
    <Image
      src="/logo.png"
      alt={alt}
      width={size}
      height={size}
      aria-hidden="true"
    />
  );
}

/** The logo as a link to `href`. Don't render it inside another link. */
export function Logo({
  size = 22,
  href = "/",
  alt = "PatternBase",
}: {
  size?: number;
  href?: string;
  alt?: string;
}) {
  return (
    <Link href={href} aria-label={`${alt} home`} className="flex items-center">
      <LogoMark size={size} alt={alt} />
    </Link>
  );
}
