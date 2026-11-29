# Pruebas de preparación de la VM

Los casos PROV-BOOTSTRAP, PROV-ENTRY, PROV-DATABASE y PROV-EXPORT se identifican en el [documento único de pruebas](../../docs/Pruebas_sistema_ReFind.md#81-pruebas-de-herramientas-y-aprovisionamiento).

Desde la raíz del proyecto: `npm.cmd run check:provision`. Estas pruebas no instalan herramientas ni modifican servicios; usan comprobaciones y recursos temporales. No equivalen a validar una VM limpia. El [manual de VM](../../docs/Manual_VM_ReFind.md) mantiene el procedimiento real, pendiente de ejecución completa registrada.
