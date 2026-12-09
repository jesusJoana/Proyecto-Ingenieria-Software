# ADR 0003: Tres entornos separados (development, test y e2e) con configuración estricta

- **Estado:** Aceptado. La decisión figura como vigente en el diseño; su aprobación formal no está documentada.
- **Fecha:** No documentada.
- Registrado a posteriori el 09/12/2026.

## Contexto

La especificación exige un procedimiento común para limpiar y reconstruir las bases locales de desarrollo, integración y E2E que compruebe el destino y preserve el aislamiento entre entornos ([Especificación §5.5](../Especificacion_sistema_ReFind.md#55-verificación-y-condiciones-de-desarrollo)). Las suites de integración y E2E escriben en sus bases y no deben ejecutarse contra desarrollo ni contra datos reales ([Pruebas del sistema §8](../Pruebas_sistema_ReFind.md#8-ejecución-y-comprobaciones-del-entorno)).

**Motivo:** Más allá del aislamiento que exige la especificación §5.5, no documentado: pendiente de confirmar por el equipo. El comentario de `src/config.js` indica que la comprobación «evita mezclar accidentalmente bases y roles de distintos entornos».

## Decisión

ReFind funciona en tres entornos locales, cada uno con su archivo, su base y su rol:

| Entorno | Archivo local | Base y rol | Uso |
| --- | --- | --- | --- |
| development | `.env.development` | `refind_dev` / `refind_dev_user` | Desarrollo y comprobación manual con datos ficticios |
| test | `.env.test` | `refind_test` / `refind_test_user` | Integración automatizada |
| e2e | `.env.e2e` | `refind_e2e` / `refind_e2e_user` | Recorridos de navegador |

`src/config.js` exige que coincidan modo, `APP_ENV`, base y rol; conexión local a `127.0.0.1` con contraseña, puerto válido y secreto de sesión de al menos 64 caracteres, y no admite parámetros adicionales en `DATABASE_URL`. Si algo no cumple, la aplicación no arranca. Los archivos de fotos y adjuntos también se separan por entorno en `storage/environments/<entorno>/`.

## Alternativas

No documentado: pendiente de confirmar por el equipo.

## Consecuencias

Según el diseño y la especificación:

- Los tres entornos son locales y no constituyen una configuración de producción; el despliegue está pendiente ([Diseño §1](../Diseno_sistema_ReFind.md#1-alcance-y-referencias), [§10](../Diseno_sistema_ReFind.md#10-verificación-y-decisiones-pendientes)).
- No se publican `.env` ni credenciales en Git ([Diseño §2](../Diseno_sistema_ReFind.md#2-arquitectura-y-entorno)).
- Cada desarrollador registra la verificación en sus tres bases ([Especificación §5.5](../Especificacion_sistema_ReFind.md#55-verificación-y-condiciones-de-desarrollo)).

## Fuente en la documentación

- [Diseño §2 Arquitectura y entorno](../Diseno_sistema_ReFind.md#2-arquitectura-y-entorno): tabla de entornos y reglas de `src/config.js`.
- [Diseño §7 Seguridad y privacidad](../Diseno_sistema_ReFind.md#7-seguridad-y-privacidad): ubicación de los archivos por entorno.
- [Especificación §5.5 Verificación y condiciones de desarrollo](../Especificacion_sistema_ReFind.md#55-verificación-y-condiciones-de-desarrollo).
- [Manual de base de datos](../Manual_base_datos_ReFind.md): preparación de bases y roles.
- Código: [src/config.js](../../src/config.js).
