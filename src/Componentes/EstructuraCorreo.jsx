import "./hojas-de-estilo/EstructuraCorreo.css";

const DOMINIOS = ["hotmail.com", "outlook.com", "outlook.es", "gmail.com"];

function EstructuraCorreo({
  rangoMin,
  rangoMax,
  dominio,
  onChangeMin,
  onChangeMax,
  onChangeDominio,
}) {
  return (
    <div className="estructura-correo">
      <input
        type="number"
        placeholder="Mínimo"
        value={rangoMin}
        onChange={(e) => onChangeMin(Number(e.target.value))}
      />
      <span> - </span>
      <input
        type="number"
        placeholder="Máximo"
        value={rangoMax}
        onChange={(e) => onChangeMax(Number(e.target.value))}
      />
      <select value={dominio} onChange={(e) => onChangeDominio(e.target.value)}>
        {DOMINIOS.map((d) => (
          <option key={d} value={d}>
            @{d}
          </option>
        ))}
      </select>
    </div>
  );
}

export default EstructuraCorreo;
