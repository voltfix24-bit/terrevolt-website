import { useState, type ImgHTMLAttributes } from "react";
import TerreVoltLoader from "@/components/TerreVoltLoader";

/** Afbeelding met neutrale placeholder en 40px loader tot de afbeelding geladen is. */
export function LoadingImage({ className, onLoad, onError, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const [loaded, setLoaded] = useState(false);
  return (
    <span className="relative block h-full w-full">
      {!loaded && (
        <span className="absolute inset-0 flex items-center justify-center bg-muted/40" aria-hidden="true">
          <TerreVoltLoader size={40} />
        </span>
      )}
      <img
        {...props}
        className={className}
        onLoad={(e) => { setLoaded(true); onLoad?.(e); }}
        onError={(e) => { setLoaded(true); onError?.(e); }}
      />
    </span>
  );
}
