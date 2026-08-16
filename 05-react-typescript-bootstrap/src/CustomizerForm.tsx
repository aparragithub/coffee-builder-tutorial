import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Stack from "react-bootstrap/Stack";
import { drinks, extras, milks, sizes, type DrinkKey, type ExtraKey, type MilkKey, type Option, type SizeKey } from "./catalog";

interface CustomizerFormProps {
  drink: DrinkKey;
  size: SizeKey;
  milk: MilkKey;
  selectedExtras: ExtraKey[];
  onDrinkChange: (drink: DrinkKey) => void;
  onSizeChange: (size: SizeKey) => void;
  onMilkChange: (milk: MilkKey) => void;
  onExtraChange: (extra: ExtraKey, checked: boolean) => void;
  onReset: () => void;
}

interface RadioGroupProps<Key extends string> {
  title: string;
  name: string;
  options: Option<Key>[];
  selected: Key;
  isDisabled?: (key: Key) => boolean;
  onChange: (key: Key) => void;
}

function RadioGroup<Key extends string>({ title, name, options, selected, isDisabled, onChange }: RadioGroupProps<Key>) {
  return (
    <fieldset className="mb-4">
      <legend className="h5">{title}</legend>
      <Stack gap={2}>
        {options.map((option) => (
          <Form.Check
            key={option.key}
            type="radio"
            id={`${name}-${option.key}`}
            name={name}
            label={option.label}
            checked={selected === option.key}
            disabled={isDisabled?.(option.key)}
            onChange={() => onChange(option.key)}
          />
        ))}
      </Stack>
    </fieldset>
  );
}

export function CustomizerForm(props: CustomizerFormProps) {
  const milkIsDisabled = (milk: MilkKey) =>
    props.drink === "espresso" ? milk !== "none" : props.drink !== "americano" && milk === "none";

  return (
    <Form className="p-4 p-md-5">
      <RadioGroup title="Bebida" name="drink" options={drinks} selected={props.drink} onChange={props.onDrinkChange} />
      <RadioGroup title="Tamaño" name="size" options={sizes} selected={props.size} onChange={props.onSizeChange} />
      <RadioGroup title="Leche" name="milk" options={milks} selected={props.milk} isDisabled={milkIsDisabled} onChange={props.onMilkChange} />

      <fieldset className="mb-4">
        <legend className="h5">Extras</legend>
        <Stack gap={2}>
          {extras.map((extra) => (
            <Form.Check
              key={extra.key}
              type="checkbox"
              id={`extra-${extra.key}`}
              label={extra.label}
              checked={props.selectedExtras.includes(extra.key)}
              onChange={(event) => props.onExtraChange(extra.key, event.currentTarget.checked)}
            />
          ))}
        </Stack>
      </fieldset>

      <Button variant="dark" type="button" onClick={props.onReset}>Restablecer pedido</Button>
    </Form>
  );
}
