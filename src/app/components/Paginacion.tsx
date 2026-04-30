"use client";

const Paginacion = ({ pagina, setPagina }: { pagina: number; setPagina: (pagina: number) => void }) => {
  return (
    <div className="paginacion">
      <button disabled={pagina === 1} onClick={() => {
          if (pagina > 1) { setPagina(pagina - 1) }
        }}
      >
        Anterior
      </button>

      <span>Página {pagina}</span>

      <button onClick={() => setPagina(pagina + 1)}>Siguiente</button>
    </div>
  );
}

export default Paginacion;