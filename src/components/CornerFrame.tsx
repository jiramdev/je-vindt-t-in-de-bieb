import Image from "next/image";

interface CornerFrameProps {
  src: string;
  alt: string;
  aspectClass?: string;
  priority?: boolean;
}

/**
 * Editorial frame featuring the four separate Brht Lime (#C5F451)
 * geometric corner shapes around high-contrast black-and-white photography.
 */
export function CornerFrame({
  src,
  alt,
  aspectClass = "aspect-[4/3]",
  priority = false,
}: CornerFrameProps) {
  return (
    <div className="relative p-2.5 sm:p-3">
      {/* Top-Left Corner */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-6 w-6 border-l-4 border-t-4 border-[#C5F451]"
      />
      {/* Top-Right Corner */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-6 w-6 border-r-4 border-t-4 border-[#C5F451]"
      />
      {/* Bottom-Left Corner */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-6 w-6 border-b-4 border-l-4 border-[#C5F451]"
      />
      {/* Bottom-Right Corner */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-6 w-6 border-b-4 border-r-4 border-[#C5F451]"
      />

      <div
        className={`relative w-full overflow-hidden bg-[#000000] ${aspectClass}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 800px"
          className="object-cover grayscale contrast-125 transition-transform duration-500 hover:scale-105"
        />
      </div>
    </div>
  );
}
