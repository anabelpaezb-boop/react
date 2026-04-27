import { useState } from "react";

interface Columna<T> {
  clave: keyof T;
  titulo: string;
}

interface DataTableProps<T> {
  datos: T[];
  columnas: Columna<T>[];
}

export function DataTable<T extends { id: string }>({ datos, columnas }: DataTableProps<T>) {
  const [filaEditando, setFilaEditando] = useState<Partial<T> | null>(null);

  function iniciarEdicion(fila: T): void {
    setFilaEditando(fila);
  }

  return (
    <div>
      <table>
        <thead>
          <tr>
            {columnas.map((columna) => (
              <th key={String(columna.clave)}>{columna.titulo}</th>
            ))}
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {datos.map((fila) => (
            <tr key={fila.id}>
              {columnas.map((columna) => (
                <td key={String(columna.clave)}>
                  {String(fila[columna.clave])}
                </td>
              ))}
              <td>
                <button onClick={() => iniciarEdicion(fila)}>Editar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {filaEditando && (
        <pre>{JSON.stringify(filaEditando, null, 2)}</pre>
      )}
    </div>
  );
}