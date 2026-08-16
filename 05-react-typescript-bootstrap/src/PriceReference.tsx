import Card from "react-bootstrap/Card";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import Table from "react-bootstrap/Table";
import { drinks, extras, milks, sizes, usdFormatter, type Option } from "./catalog";

interface PriceTableProps {
  title: string;
  priceHeading: string;
  options: Option<string>[];
}

function PriceTable({ title, priceHeading, options }: PriceTableProps) {
  return (
    <Table bordered striped responsive className="mb-0">
      <caption className="caption-top fw-bold">{title}</caption>
      <thead className="table-light"><tr><th>Opción</th><th className="text-end">{priceHeading}</th></tr></thead>
      <tbody>
        {options.map((option) => <tr key={option.key}><td>{option.label}</td><td className="text-end">{usdFormatter.format(option.price)} USD</td></tr>)}
      </tbody>
    </Table>
  );
}

export function PriceReference() {
  return (
    <Card className="shadow-sm">
      <Card.Body className="p-4">
        <Card.Title as="h2" className="h3">Referencia de precios (USD)</Card.Title>
        <Card.Text>Los precios de las bebidas son la base. El tamaño, la leche y los extras se suman por separado. Todos los importes están expresados en USD.</Card.Text>
        <Row xs={1} md={2} className="g-4">
          <Col><PriceTable title="Bebidas" priceHeading="Precio base (USD)" options={drinks} /></Col>
          <Col><PriceTable title="Tamaños" priceHeading="Costo adicional (USD)" options={sizes} /></Col>
          <Col><PriceTable title="Leches" priceHeading="Costo adicional (USD)" options={milks} /></Col>
          <Col><PriceTable title="Extras" priceHeading="Costo adicional (USD)" options={extras} /></Col>
        </Row>
      </Card.Body>
    </Card>
  );
}
