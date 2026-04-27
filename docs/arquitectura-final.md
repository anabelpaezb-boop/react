# Arquitectura final del proyecto

Este proyecto utiliza TypeScript junto con React para construir una interfaz de usuario más segura, mantenible y escalable.

## Genéricos

Se ha creado un componente genérico `DataTable<T>`, que permite representar tablas reutilizables para diferentes tipos de datos.

Gracias al uso de genéricos, el componente no depende de una entidad concreta, sino que puede trabajar con cualquier objeto que tenga un identificador `id`.

Esto evita duplicar código y mantiene la seguridad de tipos.

## Uniones discriminadas

El estado de una matrícula se ha modelado mediante una unión discriminada llamada `EstadoMatricula`.

Esta unión permite representar únicamente estados válidos:

- `ACTIVA`
- `SUSPENDIDA`
- `FINALIZADA`

Cada estado tiene sus propios datos asociados, evitando estructuras ambiguas llenas de propiedades opcionales.

## Análisis exhaustivo con never

La función `generarReporte` utiliza un `switch` sobre la propiedad `tipo`.

En el bloque `default` se usa el tipo `never`, lo que permite que TypeScript detecte errores si en el futuro se añade un nuevo estado y no se contempla en la función.

Esto mejora la escalabilidad del código.

## Tipos de utilidad

En el componente `DataTable<T>` se utiliza `Partial<T>` para representar una fila en proceso de edición.

Esto es útil porque, durante la edición, el usuario puede modificar solo algunos campos y no necesariamente todos los datos de la entidad.

## Librería externa

Se ha instalado la librería `date-fns` para trabajar con fechas.

La función `calcularDiferenciaDias` recibe dos objetos `Date` y devuelve un `number`, manteniendo tipos estrictos tanto en los parámetros como en el valor de retorno.

## Comparación con JavaScript estándar

Si este proyecto se hubiera desarrollado únicamente con JavaScript, muchos errores solo aparecerían en tiempo de ejecución.

Con TypeScript, los errores se detectan antes gracias al compilador.

Esto reduce fallos en producción, mejora la documentación del código y facilita el mantenimiento del proyecto.