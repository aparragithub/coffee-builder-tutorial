import type { DrinkKey, ExtraKey, MilkKey, SizeKey } from "./catalog";

interface DrinkPreviewProps {
  drink: DrinkKey;
  size: SizeKey;
  milk: MilkKey;
  selectedExtras: ExtraKey[];
  drinkName: string;
  milkSummary: string;
  extrasSummary: string;
  formattedTotal: string;
}

export function DrinkPreview({ drink, size, milk, selectedExtras, drinkName, milkSummary, extrasSummary, formattedTotal }: DrinkPreviewProps) {
  const cupClasses = [
    "cup",
    size,
    drink,
    milk !== "none" ? milk : "",
    selectedExtras.includes("extraShot") ? "extra-shot" : "",
    selectedExtras.includes("vanilla") ? "vanilla" : "",
    selectedExtras.includes("caramel") ? "caramel" : "",
  ].filter(Boolean).join(" ");

  return (
    <section className="col-12 col-lg-7 preview-panel d-flex flex-column align-items-center justify-content-between text-center p-4 p-md-5" aria-live="polite">
      <h2 className="h3">Tu bebida</h2>
      <div className="drink-stage d-flex flex-column align-items-center justify-content-end w-100">
        <div className={cupClasses}>
          {selectedExtras.includes("whippedCream") && <div className="cream-layer" />}
          <div className="foam-layer" />
          <div className="milk-layer" />
          <div className="coffee-layer" />
        </div>
        <div className="saucer" />
      </div>
      <div className="summary w-100 p-4 rounded">
        <h3 className="h4">{drinkName}</h3>
        <p>{milkSummary}</p>
        <p>{extrasSummary}</p>
        <p className="fs-5 mb-0">Total: <strong>{formattedTotal} USD</strong></p>
      </div>
    </section>
  );
}
