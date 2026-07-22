import "./hojas-de-estilo/GeneroCorreo.css";

function GeneroCorreo({ value, onChange }) {
  return (
    <div className="opciones-genero">
      <label>
        <input
          type="radio"
          name="genero"
          checked={value === "M"}
          onChange={() => onChange("M")}
        />
        Hombre
      </label>
      <label>
        <input
          type="radio"
          name="genero"
          checked={value === "F"}
          onChange={() => onChange("F")}
        />
        Mujer
      </label>
      <label>
        <input
          type="radio"
          name="genero"
          checked={value === "random"}
          onChange={() => onChange("random")}
        />
        Aleatorio
      </label>
    </div>
  );
}

export default GeneroCorreo;
