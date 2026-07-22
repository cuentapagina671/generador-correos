import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../supabaseClient";
import "./hojas-de-estilo/AdministrarPage.css";
import "../app.css";

function AdministrarPage() {
  const [nuevoNombre, setNuevoNombre] = useState("");
  const [generoNuevoNombre, setGeneroNuevoNombre] = useState("M");
  const [nuevoApellido, setNuevoApellido] = useState("");

  const [mostrarListas, setMostrarListas] = useState(false);
  const [nombres, setNombres] = useState([]);
  const [apellidos, setApellidos] = useState([]);
  const [filtroGenero, setFiltroGenero] = useState("todos"); // 'todos' | 'M' | 'F'

  async function cargarListas() {
    const { data: nombresData } = await supabase
      .from("nombres")
      .select("*")
      .eq("eliminado", false)
      .order("nombre", { ascending: true });

    const { data: apellidosData } = await supabase
      .from("apellidos")
      .select("*")
      .eq("eliminado", false)
      .order("apellido", { ascending: true });

    setNombres(nombresData || []);
    setApellidos(apellidosData || []);
  }

  useEffect(() => {
    if (mostrarListas) cargarListas();
  }, [mostrarListas]);

  function capitalizar(texto) {
    const limpio = texto.trim();
    if (!limpio) return "";
    return limpio.charAt(0).toUpperCase() + limpio.slice(1).toLowerCase();
  }

  async function agregarNombre() {
    if (!nuevoNombre.trim()) return;
    const nombreFormateado = capitalizar(nuevoNombre);
    await supabase
      .from("nombres")
      .insert({ nombre: nombreFormateado, genero: generoNuevoNombre });
    setNuevoNombre("");
    if (mostrarListas) cargarListas();
  }

  async function agregarApellido() {
    if (!nuevoApellido.trim()) return;
    const apellidoFormateado = capitalizar(nuevoApellido);
    await supabase.from("apellidos").insert({ apellido: apellidoFormateado });
    setNuevoApellido("");
    if (mostrarListas) cargarListas();
  }

  async function eliminarNombre(id) {
    await supabase.from("nombres").update({ eliminado: true }).eq("id", id);
    cargarListas();
  }

  async function eliminarApellido(id) {
    await supabase.from("apellidos").update({ eliminado: true }).eq("id", id);
    cargarListas();
  }

  const nombresFiltrados =
    filtroGenero === "todos"
      ? nombres
      : nombres.filter((n) => n.genero === filtroGenero);

  return (
    <div className="contenedor">
      <header className="encabezado">
        <Link to="/" className="boton-admin boton-atras">
          Atras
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
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <h1>Administrar Nombres y Apellidos</h1>
        </div>
      </header>

      <main className="panel panel-administrar">
        <div className="fila-agregar">
          <div className="campo-agregar">
            <div className="fila-etiqueta-genero">
              <label>Nombre:</label>
              <div className="opciones-genero opciones-genero-compacto">
                <label>
                  <input
                    type="radio"
                    name="generoNuevo"
                    checked={generoNuevoNombre === "M"}
                    onChange={() => setGeneroNuevoNombre("M")}
                  />
                  Hombre
                </label>
                <label>
                  <input
                    type="radio"
                    name="generoNuevo"
                    checked={generoNuevoNombre === "F"}
                    onChange={() => setGeneroNuevoNombre("F")}
                  />
                  Mujer
                </label>
              </div>
            </div>
            <input
              type="text"
              placeholder="nombre ✓ | Nombre ✓"
              value={nuevoNombre}
              onChange={(e) => setNuevoNombre(e.target.value)}
            />
            <button onClick={agregarNombre}>Añadir</button>
          </div>

          <div className="campo-agregar">
            <div className="fila-etiqueta-genero">
              <label>Apellido:</label>
            </div>
            <input
              type="text"
              placeholder="apellido ✓ | Apellido ✓"
              value={nuevoApellido}
              onChange={(e) => setNuevoApellido(e.target.value)}
            />
            <button onClick={agregarApellido}>Añadir</button>
          </div>
        </div>

        <button
          className="boton-toggle-lista"
          onClick={() => setMostrarListas(!mostrarListas)}
        >
          {mostrarListas
            ? "Ocultar nombres y apellidos guardados"
            : "Ver nombres y apellidos guardados"}
        </button>

        {mostrarListas && (
          <>
            <div className="fila-filtro">
              <label>Filtrar nombres:</label>
              <select
                value={filtroGenero}
                onChange={(e) => setFiltroGenero(e.target.value)}
              >
                <option value="todos">Todos</option>
                <option value="M">Hombre</option>
                <option value="F">Mujer</option>
              </select>
            </div>

            <div className="listas-datos">
              <div className="lista-columna">
                <h3>Nombres ({nombresFiltrados.length})</h3>
                <ul>
                  {nombresFiltrados.map((n) => (
                    <li key={n.id}>
                      {n.nombre} ({n.genero})
                      <button onClick={() => eliminarNombre(n.id)}>
                        Eliminar
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lista-columna">
                <h3>Apellidos ({apellidos.length})</h3>
                <ul>
                  {apellidos.map((a) => (
                    <li key={a.id}>
                      {a.apellido}
                      <button onClick={() => eliminarApellido(a.id)}>
                        Eliminar
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default AdministrarPage;
