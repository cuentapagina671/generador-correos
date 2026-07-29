import { createClient } from "@supabase/supabase-js";

function responder(contenido, status = 200) {
  return new Response(JSON.stringify(contenido), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store, max-age=0",
    },
  });
}

export async function GET(request) {
  try {
    // Verifica que la petición provenga del Cron Job de Vercel.
    const cronSecret = process.env.CRON_SECRET;
    const authorization = request.headers.get("authorization");

    if (!cronSecret) {
      return responder(
        {
          ok: false,
          error: "CRON_SECRET no está configurado en Vercel.",
        },
        500,
      );
    }

    if (authorization !== `Bearer ${cronSecret}`) {
      return responder(
        {
          ok: false,
          error: "No autorizado.",
        },
        401,
      );
    }

    // Estas variables ya son utilizadas por tu aplicación desplegada.
    const supabaseUrl = process.env.VITE_SUPABASE_URL;
    const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
      return responder(
        {
          ok: false,
          error: "Faltan las variables de entorno de Supabase.",
        },
        500,
      );
    }

    /*
     * No importamos src/supabaseClient.js porque ese archivo usa
     * import.meta.env, propio de Vite y del código del navegador.
     * Aquí estamos dentro de una función de servidor de Vercel.
     */
    const supabase = createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    });

    /*
     * Realizamos tres consultas pequeñas.
     * No insertan, modifican ni eliminan información.
     */
    const resultados = await Promise.all([
      supabase
        .from("nombres")
        .select("id")
        .eq("eliminado", false)
        .eq("genero", "M")
        .limit(1),

      supabase
        .from("nombres")
        .select("id")
        .eq("eliminado", false)
        .eq("genero", "F")
        .limit(1),

      supabase.from("apellidos").select("id").eq("eliminado", false).limit(1),
    ]);

    const errores = resultados
      .map((resultado, indice) => {
        if (!resultado.error) return null;

        return {
          consulta: indice + 1,
          mensaje: resultado.error.message,
        };
      })
      .filter(Boolean);

    if (errores.length > 0) {
      console.error("Error al consultar Supabase:", errores);

      return responder(
        {
          ok: false,
          error: "Una o más consultas a Supabase fallaron.",
          detalles: errores,
        },
        500,
      );
    }

    return responder({
      ok: true,
      mensaje: "Supabase fue consultado correctamente.",
      consultasRealizadas: resultados.length,
      ejecutadoEn: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error inesperado en keep-alive:", error);

    return responder(
      {
        ok: false,
        error: "Error inesperado al ejecutar el keep-alive.",
      },
      500,
    );
  }
}
