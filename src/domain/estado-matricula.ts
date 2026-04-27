interface Asignatura {
  readonly id: string;
  nombre: string;
  creditos: number;
}

interface MatriculaActiva {
  tipo: "ACTIVA";
  asignaturas: Asignatura[];
}

interface MatriculaSuspendida {
  tipo: "SUSPENDIDA";
  motivo: string;
}

interface MatriculaFinalizada {
  tipo: "FINALIZADA";
  notaMedia: number;
}

type EstadoMatricula =
  | MatriculaActiva
  | MatriculaSuspendida
  | MatriculaFinalizada;

export function generarReporte(estado: EstadoMatricula): string {
  switch (estado.tipo) {
    case "ACTIVA":
      return `Matrícula activa con ${estado.asignaturas.length} asignaturas.`;

    case "SUSPENDIDA":
      return `Matrícula suspendida. Motivo: ${estado.motivo}.`;

    case "FINALIZADA":
      return `Matrícula finalizada con nota media ${estado.notaMedia}.`;

    default: {
      const comprobacionExhaustiva: never = estado;
      throw new Error(`Estado no manejado: ${comprobacionExhaustiva}`);
    }
  }
}