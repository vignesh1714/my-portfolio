import Link from "next/link";
import Image from "next/image";

const LOGO_SRC = "/vignesh-logo.png";
const LOGO_WIDTH = 382;
const LOGO_HEIGHT = 153;

export default function Logo({ linkClassName = "", className = "" }) {
  return (
    <Link
      href="/"
      className={`group inline-flex shrink-0 items-center hover:opacity-90 transition-opacity ${linkClassName}`}
      aria-label="Vignesh Developer — Home"
    >
      <Image
        src={LOGO_SRC}
        alt="Vignesh Developer"
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
        priority
        className={`h-10 w-auto sm:h-12 md:h-14 transition-[filter] duration-300 dark:invert ${className}`}
      />
    </Link>
  );
}
