# Arquitectura funcional

## Componentes

```mermaid
flowchart LR
  UI[index.html + app.js] --> RULES[Reglas de operación]
  UI --> DATA[data.js · datos iniciales]
  RULES --> DB[(IndexedDB del navegador)]
  DB --> VIEWS[Resumen, solicitudes, recursos y seguimiento]
```

La interfaz y las reglas viven en `app.js`; `data.js` aporta una copia inicial y `styles.css` conserva el diseño adaptable. IndexedDB guarda el estado completo del espacio de trabajo. No hay servidor ni sincronización entre dispositivos.

## Modelo local

- `requests`: origen, destino, carga, prioridad y ciclo de estado.
- `vehicles`: patente, tipo, capacidad, ubicación y última mantención.
- `drivers`: datos de contacto operativo, licencia, vencimiento y sucursal.
- `assignments`: vínculo entre solicitud, vehículo y conductor; estados de ruta.
- `incidents`: gravedad y seguimiento relacionado a una asignación.
- `maintenance`: órdenes preventivas y correctivas.
- `documents`: vencimientos legales por patente.
- `contingency`: registros manuales guardados localmente.

## Reglas principales

1. Una asignación requiere solicitud aprobada, vehículo disponible, conductor habilitado y capacidad suficiente.
2. Una asignación activa reserva vehículo y conductor. Si falla, la solicitud queda pendiente de reasignación.
3. Una orden de mantenimiento abierta o un documento vencido bloquean la disponibilidad de ese vehículo.
4. Un incidente crítico crea una orden de mantenimiento correctiva.
5. Los estados de flota y conductores se recalculan al guardar cambios.
