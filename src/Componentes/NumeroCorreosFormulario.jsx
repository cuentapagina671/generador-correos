import "./hojas-de-estilo/NumeroCorreosFormulario.css";

function NumeroCorreosFormulario({ value, onChange }) {
  return (
    <input
      type="number"
      min="1"
      className="numero-correos"
      placeholder="Numero de correos"
      value={value}
      onChange={(e) =>
        onChange(e.target.value === "" ? "" : Number(e.target.value))
      }
    />
  );
}

export default NumeroCorreosFormulario;
