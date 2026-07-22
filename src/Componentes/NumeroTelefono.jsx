import "./hojas-de-estilo/NumeroTelefono.css";

const ESTADOS = [
  { label: "Kentucky (+502)", codigo: "502" },
  { label: "Virginia (+703)", codigo: "703" },
  { label: "West Virginia (+304)", codigo: "304" },
  { label: "North Carolina (+919)", codigo: "919" },
  { label: "South Carolina (+803)", codigo: "803" },
  { label: "Georgia (+470)", codigo: "470" },
  { label: "Tennessee (+615)", codigo: "615" },
  { label: "Arkansas (+501)", codigo: "501" },
  { label: "Missouri (+314)", codigo: "314" },
  { label: "Illinois (+312)", codigo: "312" },
  { label: "Indiana (+317)", codigo: "317" },
  { label: "Ohio (+330)", codigo: "330" },
  { label: "Texas (+512)", codigo: "512" },
  { label: "California (+213)", codigo: "213" },
  { label: "Florida (+305)", codigo: "305" },
  { label: "Pennsylvania (+215)", codigo: "215" },
  { label: "Michigan (+313)", codigo: "313" },
  { label: "New York (+212)", codigo: "212" },
  { label: "Colorado (+303)", codigo: "303" },
];

export const OPCIONES_TELEFONO = [
  "No",
  "Aleatorio",
  ...ESTADOS.map((e) => e.label),
];
export { ESTADOS };

function NumeroTelefono({ value, onChange }) {
  const manejarCambio = (opcion) => {
    if (opcion === "No" || opcion === "Aleatorio") {
      onChange([opcion]);
    } else {
      let nuevaSeleccion;
      if (value.includes(opcion)) {
        nuevaSeleccion = value.filter((item) => item !== opcion);
      } else {
        nuevaSeleccion = [
          ...value.filter((item) => item !== "No" && item !== "Aleatorio"),
          opcion,
        ];
      }
      onChange(nuevaSeleccion);
    }
  };

  return (
    <div className="grid-telefonos">
      {OPCIONES_TELEFONO.map((opcion) => (
        <label key={opcion} className="opcion-telefono">
          <input
            type="checkbox"
            checked={value.includes(opcion)}
            onChange={() => manejarCambio(opcion)}
          />
          <span>{opcion}</span>
        </label>
      ))}
    </div>
  );
}

export default NumeroTelefono;
