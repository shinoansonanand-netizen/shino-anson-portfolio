import Image from "next/image";
import { profileConfig } from "@/data/profile";
import { cn } from "@/lib/cn";

export interface MiniShinoAvatarProps {
  readonly className?: string;
  readonly size?: number;
  readonly decorative?: boolean;
}

/**
 * Custom chibi-style anime avatar matching Shino's likeness:
 * short textured black hair, black rectangular glasses, warm complexion,
 * confident smile, dark hoodie with electric violet (#8757FF) details,
 * and headphones resting around the neck.
 *
 * Automatically swaps to a generated raster image if `profileConfig.media.miniChibiSrc` is set.
 */
export function MiniShinoAvatar({
  className,
  size = 56,
  decorative = false,
}: MiniShinoAvatarProps) {
  const customSrc = profileConfig.media.miniChibiSrc;

  if (customSrc) {
    return (
      <Image
        src={customSrc}
        alt={decorative ? "" : "Mini Shino chibi assistant avatar"}
        aria-hidden={decorative || undefined}
        width={148}
        height={148}
        quality={90}
        fetchPriority="low"
        sizes="64px"
        className={cn("size-full scale-[1.04] object-cover object-center", className)}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : "Mini Shino chibi avatar"}
      className={cn("size-full select-none", className)}
    >
      <defs>
        <radialGradient id="mini-shino-bg" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#2A2044" />
          <stop offset="65%" stopColor="#141220" />
          <stop offset="100%" stopColor="#09090D" />
        </radialGradient>
        <linearGradient id="mini-shino-hoodie" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#262335" />
          <stop offset="100%" stopColor="#14131E" />
        </linearGradient>
        <linearGradient id="mini-shino-visor" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8757FF" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.22" />
        </linearGradient>
      </defs>

      {/* Ambient obsidian & violet backdrop */}
      <rect width="120" height="120" rx="60" fill="url(#mini-shino-bg)" />
      <circle cx="60" cy="48" r="44" fill="#8757FF" opacity="0.14" />

      {/* Dark modern hoodie body */}
      <path
        d="M24 118 C24 91 38 80 60 80 C82 80 96 91 96 118 Z"
        fill="url(#mini-shino-hoodie)"
        stroke="#36314A"
        strokeWidth="1.5"
      />
      {/* Subtle violet hoodie accents & drawstrings */}
      <path
        d="M44 83 C49 91 71 91 76 83"
        fill="none"
        stroke="#8757FF"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M52 90 L50 107 M68 90 L70 107"
        stroke="#9B72FF"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="50" cy="108" r="2" fill="#38BDF8" />
      <circle cx="70" cy="108" r="2" fill="#38BDF8" />

      {/* Minimalist matte headphones resting around neck */}
      <path
        d="M41 83 C41 93 79 93 79 83"
        fill="none"
        stroke="#1C1A26"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <rect
        x="36"
        y="79"
        width="9"
        height="13"
        rx="4"
        fill="#1E1C2A"
        stroke="#8757FF"
        strokeWidth="1.4"
      />
      <rect
        x="75"
        y="79"
        width="9"
        height="13"
        rx="4"
        fill="#1E1C2A"
        stroke="#38BDF8"
        strokeWidth="1.4"
      />

      {/* Neck */}
      <rect x="53" y="72" width="14" height="12" rx="6" fill="#A97454" />

      {/* Ears */}
      <circle cx="30" cy="55" r="6" fill="#BA8260" />
      <circle cx="90" cy="55" r="6" fill="#BA8260" />

      {/* Chibi Head */}
      <path
        d="M31 48 C31 28 43 20 60 20 C77 20 89 28 89 48 C89 68 77 79 60 79 C43 79 31 68 31 48 Z"
        fill="#C68E6B"
      />
      {/* Subtle warm cheek shading */}
      <ellipse cx="42" cy="62" rx="4.5" ry="2.4" fill="#E08B7B" opacity="0.32" />
      <ellipse cx="78" cy="62" rx="4.5" ry="2.4" fill="#E08B7B" opacity="0.32" />

      {/* Short neat textured black hair matching Shino's portrait */}
      <path
        d="M28 50 C27 30 39 14 60 14 C81 14 93 30 92 50 C90 42 86 35 79 31 C74 34 69 32 64 29 C58 34 50 35 42 32 C35 35 31 42 28 50 Z"
        fill="#14141B"
      />
      {/* Hair specular highlight */}
      <path
        d="M42 23 C50 18 66 18 76 23"
        fill="none"
        stroke="#4B4466"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Expressive eyebrows */}
      <path
        d="M40 45 Q46 42 52 44"
        fill="none"
        stroke="#14141B"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M68 44 Q74 42 80 45"
        fill="none"
        stroke="#14141B"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Bright friendly anime eyes */}
      <ellipse cx="46" cy="54" rx="4.2" ry="4.8" fill="#14141B" />
      <ellipse cx="74" cy="54" rx="4.2" ry="4.8" fill="#14141B" />
      <circle cx="47.5" cy="52.4" r="1.6" fill="#F5F3FA" />
      <circle cx="75.5" cy="52.4" r="1.6" fill="#F5F3FA" />
      <circle cx="44.8" cy="56" r="0.9" fill="#8757FF" opacity="0.8" />
      <circle cx="72.8" cy="56" r="0.9" fill="#38BDF8" opacity="0.8" />

      {/* Sleek black rectangular eyeglasses */}
      <rect
        x="34"
        y="46.5"
        width="23"
        height="15"
        rx="4.5"
        fill="url(#mini-shino-visor)"
        stroke="#0F0F16"
        strokeWidth="2.8"
      />
      <rect
        x="63"
        y="46.5"
        width="23"
        height="15"
        rx="4.5"
        fill="url(#mini-shino-visor)"
        stroke="#0F0F16"
        strokeWidth="2.8"
      />
      <path d="M57 52.5 L63 52.5" stroke="#0F0F16" strokeWidth="2.6" />
      <path d="M31 51 L34 51 M86 51 L89 51" stroke="#0F0F16" strokeWidth="2.2" />
      {/* Crisp lens reflections */}
      <path
        d="M38 50 L41 53"
        stroke="#F5F3FA"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M67 50 L70 53"
        stroke="#F5F3FA"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* Confident warm smile */}
      <path
        d="M53 67 Q60 73 67 67"
        fill="none"
        stroke="#5A2F22"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Waving hand peeking cleanly on right */}
      <g transform="translate(88 76)">
        <circle cx="9" cy="11" r="8" fill="#C68E6B" stroke="#191624" strokeWidth="1.5" />
        <path
          d="M5 7 L3 2 M9 6 L9 1 M13 7 L15 2"
          stroke="#C68E6B"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
