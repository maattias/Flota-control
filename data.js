/* Datos iniciales de ejemplo. La persistencia real se administra en IndexedDB desde app.js. */
window.FLOTA_SEED = {
  vehicles: [
    {id:'BKRT-42',plate:'BKRT-42',type:'Camioneta',model:'Toyota Hilux',capacity:1200,location:'Temuco',status:'Disponible',lastMaintenance:'2026-06-21'},
    {id:'GKRS-91',plate:'GKRS-91',type:'Furgón',model:'Peugeot Boxer',capacity:1500,location:'Temuco',status:'Disponible',lastMaintenance:'2026-03-22'},
    {id:'FLRT-15',plate:'FLRT-15',type:'Camión liviano',model:'Mercedes Sprinter',capacity:2500,location:'Temuco',status:'En ruta',lastMaintenance:'2026-04-01'},
    {id:'KPNW-88',plate:'KPNW-88',type:'Camioneta',model:'Ford Ranger',capacity:1000,location:'Santiago',status:'Bloqueado',lastMaintenance:'2026-06-21'},
    {id:'MRTS-34',plate:'MRTS-34',type:'Furgón',model:'Renault Master',capacity:1800,location:'Los Ángeles',status:'Disponible',lastMaintenance:'2026-02-14'},
    {id:'QNBK-67',plate:'QNBK-67',type:'Camioneta',model:'Nissan NP300',capacity:900,location:'Concepción',status:'Disponible',lastMaintenance:'2026-04-28'},
    {id:'STTJ-21',plate:'STTJ-21',type:'Camión liviano',model:'VW Delivery',capacity:3000,location:'Santiago',status:'Disponible',lastMaintenance:'2026-06-20'}
  ],
  drivers: [
    {id:'DRV-001',name:'Conductor de ejemplo A',rut:'RUT-DEMO-001',license:'B+D',licenseExpiry:'2027-03-15',branch:'Temuco',status:'Disponible'},
    {id:'DRV-002',name:'Conductor de ejemplo B',rut:'RUT-DEMO-002',license:'B+D',licenseExpiry:'2027-11-20',branch:'Temuco',status:'Disponible'},
    {id:'DRV-003',name:'Conductor de ejemplo C',rut:'RUT-DEMO-003',license:'B',licenseExpiry:'2028-06-01',branch:'Santiago',status:'Disponible'},
    {id:'DRV-004',name:'Conductor de ejemplo D',rut:'RUT-DEMO-004',license:'B+D',licenseExpiry:'2027-08-30',branch:'Concepción',status:'Disponible'},
    {id:'DRV-005',name:'Conductor de ejemplo E',rut:'RUT-DEMO-005',license:'B+D+E',licenseExpiry:'2027-09-10',branch:'Los Ángeles',status:'Disponible'},
    {id:'DRV-006',name:'Conductor de ejemplo F',rut:'RUT-DEMO-006',license:'B',licenseExpiry:'2027-04-01',branch:'Temuco',status:'No habilitado'}
  ],
  requests: [
    {id:'SOL-010',origin:'Santiago',destination:'Temuco',cargo:123,priority:'Alta',status:'Completada',created:'2026-06-21T17:22:00',owner:'Operador de ejemplo'},
    {id:'SOL-009',origin:'Osorno',destination:'Temuco',cargo:10,priority:'Baja',status:'Completada',created:'2026-06-19T22:22:00',owner:'Operador de ejemplo'},
    {id:'SOL-008',origin:'Chillán',destination:'Osorno',cargo:500,priority:'Alta',status:'Rechazada',created:'2026-06-19T22:13:00',owner:'Operador de ejemplo'},
    {id:'SOL-007',origin:'Santiago',destination:'Temuco',cargo:550,priority:'Alta',status:'Aprobada',created:'2026-06-19T22:12:00',owner:'Operador de ejemplo'},
    {id:'SOL-005',origin:'Concepción',destination:'Chillán',cargo:300,priority:'Baja',status:'Cancelada',created:'2026-05-20T11:00:00',owner:'Operador de ejemplo'},
    {id:'SOL-004',origin:'Santiago',destination:'Valparaíso',cargo:2200,priority:'Alta',status:'Aprobada',created:'2026-05-20T10:15:00',owner:'Operador de ejemplo'},
    {id:'SOL-002',origin:'Temuco',destination:'Santiago',cargo:1200,priority:'Media',status:'Pendiente de reasignación',created:'2026-05-20T09:00:00',owner:'Operador de ejemplo'},
    {id:'SOL-003',origin:'Los Ángeles',destination:'Concepción',cargo:600,priority:'Baja',status:'Aprobada',created:'2026-05-20T08:30:00',owner:'Operador de ejemplo'},
    {id:'SOL-001',origin:'Temuco',destination:'Concepción',cargo:800,priority:'Alta',status:'Completada',created:'2026-05-20T07:45:00',owner:'Operador de ejemplo'},
    {id:'SOL-006',origin:'Temuco',destination:'Osorno',cargo:950,priority:'Alta',status:'Reprogramada',created:'2026-05-19T16:00:00',owner:'Operador de ejemplo'}
  ],
  assignments: [
    {id:'AS-015',requestId:'SOL-001',plate:'STTJ-21',driver:'Conductor de ejemplo E',status:'Cerrada',start:'2026-06-21T22:16:00',end:'2026-06-21T23:45:00'},
    {id:'AS-014',requestId:'SOL-007',plate:'STTJ-21',driver:'Conductor de ejemplo E',status:'Completada con incidencia',start:'2026-06-21T22:08:00',end:'2026-06-22T02:00:00'},
    {id:'AS-010',requestId:'SOL-007',plate:'KPNW-88',driver:'Conductor de ejemplo C',status:'Fallida',start:'2026-06-21T04:19:00',end:'2026-06-21T06:00:00'},
    {id:'AS-003',requestId:'SOL-003',plate:'GKRS-91',driver:'Conductor de ejemplo B',status:'En ejecución',start:'2026-05-20T08:58:00',end:''},
    {id:'AS-004',requestId:'SOL-004',plate:'QNBK-67',driver:'Conductor de ejemplo A',status:'Confirmada',start:'',end:''}
  ],
  incidents: [
    {id:'INC-007',assignmentId:'AS-015',severity:'Incidente menor',status:'Resuelto',reported:'2026-06-21T22:17:00',description:'Retraso menor por congestión en ruta.',supervisor:'Supervisor de ejemplo'},
    {id:'INC-006',assignmentId:'AS-014',severity:'Incidente menor',status:'En gestión',reported:'2026-06-21T22:09:00',description:'Parada preventiva en ruta.',supervisor:'Supervisor de ejemplo'},
    {id:'INC-001',assignmentId:'AS-003',severity:'Falla crítica',status:'En gestión',reported:'2026-05-20T10:33:00',description:'Falla crítica reportada durante el traslado.',supervisor:'Supervisor de ejemplo'}
  ],
  maintenance: [
    {id:'MNT-001',plate:'BKRT-42',type:'Preventiva',description:'Revisión general de vehículo.',priority:'Alta',status:'Completada',created:'2026-05-20T08:05:00',technician:'Técnico de ejemplo'},
    {id:'MNT-002',plate:'KPNW-88',type:'Correctiva',description:'Reparación del sistema de frenos.',priority:'Alta',status:'Completada',created:'2026-05-20T10:45:00',technician:'Técnico de ejemplo'},
    {id:'MNT-004',plate:'MRTS-34',type:'Preventiva',description:'Revisión preventiva programada.',priority:'Baja',status:'Programada',created:'2026-05-22T08:00:00',technician:''},
    {id:'MNT-005',plate:'GKRS-91',type:'Preventiva',description:'Revisión del sistema de frenos.',priority:'Media',status:'Pendiente',created:'2026-06-21T04:18:00',technician:''}
  ],
  documents: [
    {id:'DOC-001',entity:'GKRS-91',name:'Permiso de circulación',expiry:'2027-06-21'},
    {id:'DOC-002',entity:'GKRS-91',name:'Seguro obligatorio',expiry:'2027-05-23'},
    {id:'DOC-003',entity:'STTJ-21',name:'Permiso de circulación',expiry:'2027-06-28'},
    {id:'DOC-004',entity:'STTJ-21',name:'Revisión técnica',expiry:'2027-06-28'},
    {id:'DOC-005',entity:'BKRT-42',name:'Seguro obligatorio',expiry:'2027-12-21'},
    {id:'DOC-006',entity:'KPNW-88',name:'Seguro obligatorio',expiry:'2027-07-30'},
    {id:'DOC-007',entity:'MRTS-34',name:'Revisión técnica',expiry:'2027-08-25'},
    {id:'DOC-008',entity:'QNBK-67',name:'Permiso de circulación',expiry:'2027-07-22'}
  ],
  contingency: []
};

