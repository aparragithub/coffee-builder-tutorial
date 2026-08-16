import { useState } from "react";
import Card from "react-bootstrap/Card";
import Col from "react-bootstrap/Col";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import { CustomizerForm } from "./CustomizerForm";
import { DrinkPreview } from "./DrinkPreview";
import { PriceReference } from "./PriceReference";
import { drinks, extras, findOption, milks, sizes, usdFormatter, type DrinkKey, type ExtraKey, type MilkKey, type SizeKey } from "./catalog";

const initialSelection = { drink: "latte" as DrinkKey, size: "medium" as SizeKey, milk: "whole" as MilkKey };

export function App() {
  const [drink, setDrink] = useState<DrinkKey>(initialSelection.drink);
  const [size, setSize] = useState<SizeKey>(initialSelection.size);
  const [milk, setMilk] = useState<MilkKey>(initialSelection.milk);
  const [selectedExtras, setSelectedExtras] = useState<ExtraKey[]>([]);

  function changeDrink(nextDrink: DrinkKey) {
    setDrink(nextDrink);
    if (nextDrink === "espresso") setMilk("none");
    else if (nextDrink !== "americano" && milk === "none") setMilk("whole");
  }

  function changeExtra(extra: ExtraKey, checked: boolean) {
    setSelectedExtras((current) => checked ? [...current, extra] : current.filter((item) => item !== extra));
  }

  function resetOrder() {
    setDrink(initialSelection.drink);
    setSize(initialSelection.size);
    setMilk(initialSelection.milk);
    setSelectedExtras([]);
  }

  const drinkOption = findOption(drinks, drink);
  const sizeOption = findOption(sizes, size);
  const milkOption = findOption(milks, milk);
  const selectedExtraOptions = selectedExtras.map((key) => findOption(extras, key));
  const total = drinkOption.price + sizeOption.price + milkOption.price
    + selectedExtraOptions.reduce((sum, extra) => sum + extra.price, 0);
  const milkSummary = milk === "none" ? milkOption.label : `Preparado con ${milkOption.label.toLowerCase()}`;
  const extrasSummary = selectedExtraOptions.length === 0
    ? "Sin extras"
    : `Extras: ${selectedExtraOptions.map((extra) => extra.label.toLowerCase()).join(", ")}`;

  return (
    <div className="bg-body-tertiary text-body min-vh-100">
      <header className="bg-dark text-white text-center py-4 px-3">
        <h1 className="display-5 fw-bold">Prepara tu café</h1>
        <p className="lead mb-0">Crea una bebida, consulta sus ingredientes y aprende cómo se calcula su precio.</p>
      </header>
      <Container as="main" className="my-4">
        <Card className="shadow-sm mb-4"><Card.Body className="p-4"><Card.Title as="h2" className="h3">Cómo funciona</Card.Title><ol className="mb-0"><li>Elige una bebida, un tamaño y, cuando la receta lo permita, si quieres leche.</li><li>Añade los extras que quieras.</li><li>Observa cómo se actualizan al instante la taza y el total.</li></ol></Card.Body></Card>
        <Card className="shadow mb-4 overflow-hidden" aria-label="Preparador de café">
          <Row className="g-0">
            <Col xs={12} lg={5} className="bg-white"><CustomizerForm drink={drink} size={size} milk={milk} selectedExtras={selectedExtras} onDrinkChange={changeDrink} onSizeChange={setSize} onMilkChange={setMilk} onExtraChange={changeExtra} onReset={resetOrder} /></Col>
            <DrinkPreview drink={drink} size={size} milk={milk} selectedExtras={selectedExtras} drinkName={`${drinkOption.label} ${sizeOption.label.toLowerCase()}`} milkSummary={milkSummary} extrasSummary={extrasSummary} formattedTotal={usdFormatter.format(total)} />
          </Row>
        </Card>
        <PriceReference />
      </Container>
      <footer className="bg-dark text-white text-center py-4 px-3"><p className="mb-0">Creado como un proyecto de React, React-Bootstrap y TypeScript para principiantes.</p></footer>
    </div>
  );
}
