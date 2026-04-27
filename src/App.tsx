import { DataTable } from "./components/DataTable";
import { calcularDiferenciaDias } from "./utils/date-utils";

interface Estudiante {
  id: string;
  nombre: string;
  email: string;
  curso: string;
}

const estudiantes: Estudiante[] = [
  {
    id: "EST-1",
    nombre: "Laura García",
    email: "laura@email.com",
    curso: "1º DAM"
  },
  {
    id: "EST-2",
    nombre: "Carlos Pérez",
    email: "carlos@email.com",
    curso: "2º DAM"
  }
];

const columnas = [
  { clave: "nombre", titulo: "Nombre" },
  { clave: "email", titulo: "Email" },
  { clave: "curso", titulo: "Curso" }
] satisfies { clave: keyof Estudiante; titulo: string }[];

function App() {
  const dias = calcularDiferenciaDias(
    new Date("2026-01-01"),
    new Date("2026-01-10")
  );

  return (
    <main>
      <h1>Gestión universitaria</h1>
      <p>Diferencia de días: {dias}</p>

      <DataTable datos={estudiantes} columnas={columnas} />
    </main>
  );
}

export default App;