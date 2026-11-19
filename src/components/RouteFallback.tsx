import TerreVoltLoader from "@/components/TerreVoltLoader";

/** Laden van een hele pagina of route: 80px, gecentreerd, transparante achtergrond. */
export function RouteFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <TerreVoltLoader size={80} label="Pagina laden" />
    </div>
  );
}
