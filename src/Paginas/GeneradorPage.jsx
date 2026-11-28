import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../supabaseClient";
import NumeroCorreosFormulario from "../Componentes/NumeroCorreosFormulario";
import EstructuraCorreo from "../Componentes/EstructuraCorreo";
import GeneroCorreo from "../Componentes/GeneroCorreo";
import NumeroTelefono, { ESTADOS } from "../Componentes/NumeroTelefono";
import BotonCopiar from "../Componentes/BotonCopiar";
import "./hojas-de-estilo/GeneradorPage.css";
import "../app.css";

function GeneradorPage() {
  const [nombres, setNombres] = useState([]);
  const [apellidos, setApellidos] = useState([]);
  const [cargando, setCargando] = useState(true);

  const [numeroCorreos, setNumeroCorreos] = useState("");
  const [rangoMin, setRangoMin] = useState(88);
  const [rangoMax, setRangoMax] = useState(95);
  const [dominio, setDominio] = useState("hotmail.com");
  const [genero, setGenero] = useState("random");
  const [telefonoSeleccion, setTelefonoSeleccion] = useState(["Aleatorio"]);

  const [resultados, setResultados] = useState([]);

  useEffect(() => {
    cargarDatos();
  }, []);

  async function cargarDatos() {
    setCargando(true);
    const { data: nombresData } = await supabase
      .from("nombres")
      .select("*")
      .eq("eliminado", false);
    const { data: apellidosData } = await supabase
      .from("apellidos")
      .select("*")
      .eq("eliminado", false);
    setNombres(nombresData || []);
    setApellidos(apellidosData || []);
    setCargando(false);
  }

  function elegirAleatorio(lista) {
    return lista[Math.floor(Math.random() * lista.length)];
  }

  function generarNumeroTelefono() {
    if (telefonoSeleccion.includes("No")) return null;

    let codigoArea;
    if (telefonoSeleccion.includes("Aleatorio")) {
      codigoArea = elegirAleatorio(ESTADOS).codigo;
    } else {
      const estadoElegido = elegirAleatorio(
        ESTADOS.filter((e) => telefonoSeleccion.includes(e.label)),
      );
    codigoArea = estadoElegido.codigo;
    }

    let central;
    do {
      const n = 2 + Math.floor(Math.random() * 8); // 2 a 9
      const xx = String(Math.floor(Math.random() * 100)).padStart(2, "0");
      central = `${n}${xx}`;
    } while (central.endsWith("11") || central === "555");
  
    // Últimos 4 dígitos: 0000 a 9999 (con ceros a la izquierda)
    const linea = String(Math.floor(Math.random() * 10000)).padStart(4, "0");
  
    return `${codigoArea}${central}${linea}`;
  }

  function generarCorreos() {
    if (nombres.length === 0 || apellidos.length === 0) {
      alert("No hay nombres o apellidos cargados en la base de datos.");
      return;
    }

    if (!numeroCorreos || numeroCorreos < 1) {
      alert("Ingresa un número de correos válido.");
      return;
    }

    const nuevosResultados = [];

    for (let i = 0; i < numeroCorreos; i++) {
      let poolNombres = nombres;
      if (genero === "M" || genero === "F") {
        poolNombres = nombres.filter((n) => n.genero === genero);
      }
      if (poolNombres.length === 0) poolNombres = nombres;

      const nombreElegido = elegirAleatorio(poolNombres).nombre;
      const apellidoElegido = elegirAleatorio(apellidos).apellido;
      const numero = Math.floor(
        rangoMin + Math.random() * (rangoMax - rangoMin + 1),
      );

      const correo =
        `${nombreElegido}${apellidoElegido}${numero}@${dominio}`.toLowerCase();
      const telefono = generarNumeroTelefono();

      nuevosResultados.push({ correo, telefono });
    }

    setResultados(nuevosResultados);
  }

  const hayTelefonos = resultados.some((r) => r.telefono);

  return (
    <div className="contenedor">
      <header className="encabezado">
        <Link to="/administrar" className="boton-admin boton-atras">
          Ver/Modificar datos
        </Link>
        <div className="titulo-con-icono">
          <div className="insignia">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          </div>
          <h1>Generador de Correos Electronicos</h1>
        </div>
      </header>

      <main className="diseno-dos-columnas">
        <section className="panel panel-config">
          <div className="campo campo-inline">
            <label>Numero de correos:</label>
            <NumeroCorreosFormulario
              value={numeroCorreos}
              onChange={setNumeroCorreos}
            />
          </div>

          <div className="campo">
            <label>Estructura del correo:</label>
            <EstructuraCorreo
              rangoMin={rangoMin}
              rangoMax={rangoMax}
              dominio={dominio}
              onChangeMin={setRangoMin}
              onChangeMax={setRangoMax}
              onChangeDominio={setDominio}
            />
          </div>

          <div className="campo campo-inline">
            <label>Genero:</label>
            <GeneroCorreo value={genero} onChange={setGenero} />
          </div>

          <div className="campo campo-telefono">
            <label>Numero de telefono:</label>
            <NumeroTelefono
              value={telefonoSeleccion}
              onChange={setTelefonoSeleccion}
            />
          </div>

          <button onClick={generarCorreos} disabled={cargando}>
            {cargando ? "Cargando datos..." : "Generar Correos"}
          </button>
        </section>

        <section className="panel panel-resultados">
          <h2>Resultados</h2>

          {resultados.length === 0 ? (
            <p className="resultados-vacio">
              Configura las opciones y presiona "Generar Correos" para ver los
              resultados aquí.
            </p>
          ) : (
            <div className="resultados-grid">
              <div className="columna-datos">
                {resultados.map((r, i) => (
                  <div className="fila-dato" key={`correo-${i}`}>
                    <span className="numero-fila">{i + 1}.</span>
                    <span className="dato-correo">{r.correo}</span>
                    <BotonCopiar texto={r.correo} />
                  </div>
                ))}
              </div>
              {hayTelefonos && (
                <div className="columna-datos">
                  {resultados.map((r, i) => (
                    <div className="fila-dato" key={`tel-${i}`}>
                      <span className="dato-telefono">{r.telefono}</span>
                      <BotonCopiar texto={r.telefono} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default GeneradorPage;
