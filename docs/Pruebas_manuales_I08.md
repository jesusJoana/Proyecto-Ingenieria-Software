# Revisión manual del Foro de la comunidad

Guía del 29/11/2026 para FOR/I08. **Pendiente de ejecutar y aceptar por Jesús.** Las pruebas automatizadas no completan esta revisión.

## Preparar la aplicación

Desde la raíz del repositorio, detén el servidor de desarrollo si está arrancado. Aplica únicamente las migraciones pendientes y arranca de nuevo:

```powershell
npm.cmd run db:migrate
npm.cmd run dev
```

La migración 015 amplía el foro y las notificaciones; conserva las migraciones anteriores y los datos existentes. No requiere reiniciar ni vaciar la base. En esta entrega se ha aplicado a test y E2E, no a desarrollo.

Abre la dirección local mostrada por el servidor. Utiliza dos cuentas de prueba en navegadores o sesiones independientes. Accede a **Foro** desde la navegación.

## Comprobaciones

1. Sin sesión, intenta abrir `/foro`: debe exigir acceso. Con sesión, comprueba el nombre Foro de la comunidad y la norma visible de dudas/orientación, sin anuncios de objetos.
2. Publica una pregunta breve. No hay campos para fotos o adjuntos. Comprueba que un texto vacío o solo de espacios no se acepta y que el máximo es 2.000 caracteres.
3. Desde la otra cuenta, responde al comentario; vuelve a la primera cuenta para contestar a esa respuesta. Comprueba que los mensajes propios no muestran Responder y sí Editar comentario. Todas permanecen bajo el comentario original, sin sangrías adicionales, indicando a quién responden.
4. Prueba ambos votos, cambia de uno a otro y retíralo pulsando el activo. Comprueba los contadores; no debe mostrarse la lista de votantes. También se puede votar un mensaje propio.
5. Edita un mensaje propio sin cambiar el texto: los votos permanecen. Cambia el contenido: aparece Editado, conserva la posición y los votos vuelven a cero. La otra cuenta no puede editarlo ni eliminarlo.
6. Elimina un comentario con respuestas: queda Comentario eliminado, sin texto ni autor y sin votos o respuesta directa. Las respuestas siguen visibles y pueden recibir respuestas. Repite con una respuesta que tenga otras respuestas.
7. Revisa Mis avisos: responder al comentario avisa a su autor; responder a una respuesta avisa a su autor. El enlace conduce al mensaje y lo resalta. Marca el aviso como leído y comprueba que permanece leído tras recargar. No hay avisos por votos. No se permite responder a mensajes propios.
8. Con más de 20 comentarios/respuestas, comprueba Cargar más y Cargar más respuestas. Los principales van del más reciente al más antiguo; las respuestas, al contrario.
9. Mientras escribes un borrador, publica desde otra cuenta. Espera al sondeo de novedades (hasta 15 segundos con la pestaña visible) y pulsa Hay nuevos comentarios. El borrador debe conservarse. Comprueba también la carga de respuestas mientras escribes.
10. Repite el recorrido esencial en móvil o ventana estrecha. Comprueba lectura, controles, navegación, ausencia de desplazamiento horizontal de la página y funcionamiento de las publicaciones/reclamaciones anteriores.

Registra para cada punto cuenta/condición, resultado y cualquier incidencia. No uses datos personales reales ni anuncios de pérdidas para estas comprobaciones. La norma de contenido es informativa: no existe un filtro semántico por palabras.
