import type { Directive } from '../types'

export const DEMO_DIRECTIVE: Directive = {
  id: 'demo-001',
  title: 'Directiva Técnica de Administración Logística',
  code: 'DT-LOG-001',
  version: '2.1',
  effective_date: '2024-01-01',
  authority: 'Dirección de Logística — JEMGE',
  status: 'vigente',
  file_url: null,
  observations: 'Versión de demostración — datos de ejemplo para prueba del sistema.',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  extracted_text: `
DIRECTIVA TÉCNICA DE ADMINISTRACIÓN LOGÍSTICA
Código: DT-LOG-001 | Versión: 2.1 | Vigencia: 01 ENE 2024
Autoridad: Dirección de Logística — JEMGE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CAPÍTULO I — DISPOSICIONES GENERALES

Artículo 1°. Objeto.
La presente directiva establece los criterios técnicos para la administración, clasificación, tasación, depreciación y baja de los efectos y materiales pertenecientes al patrimonio institucional.

Artículo 2°. Ámbito de aplicación.
Las disposiciones de esta directiva son de aplicación obligatoria para todas las unidades, dependencias y organismos del Ejército Argentino que administren bienes patrimoniales.

Artículo 3°. Glosario.
a) Efecto: Todo bien material registrado en el inventario institucional.
b) Vida útil: Período estimado durante el cual un efecto mantiene aptitud para su empleo operacional.
c) Valor residual: Valor que se asigna al efecto al término de su vida útil.
d) Depreciación: Disminución sistemática del valor de un efecto en función del tiempo y el uso.
e) Familia logística: Agrupamiento de efectos con características funcionales similares.
f) Arancel: Valor monetario asignado a un efecto a los fines administrativos.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CAPÍTULO II — CLASIFICACIÓN DE EFECTOS Y FAMILIAS LOGÍSTICAS

Artículo 4°. Familias logísticas.
Los efectos se agrupan en las siguientes familias logísticas:

  FAM-01 — Armamento y accesorios
  FAM-02 — Vehículos y medios de transporte
  FAM-03 — Equipo individual de campaña
  FAM-04 — Material de comunicaciones
  FAM-05 — Equipo colectivo de campaña
  FAM-06 — Herramientas y equipos técnicos
  FAM-07 — Material de sanidad
  FAM-08 — Vestuario y equipamiento personal
  FAM-09 — Material de intendencia
  FAM-10 — Infraestructura y equipamiento fijo

Artículo 5°. Asignación de familia logística.
La asignación de familia logística se determina por la función primaria del efecto:
a) Carpa individual o colectiva: FAM-05 (Equipo colectivo de campaña).
b) Bolsa de dormir, colchoneta y equipo de pernocte: FAM-03 (Equipo individual de campaña).
c) Fusil, pistola y accesorios de armas: FAM-01 (Armamento y accesorios).
d) Radio portátil y equipo de comunicaciones: FAM-04 (Material de comunicaciones).
e) Botiquín y material sanitario: FAM-07 (Material de sanidad).
f) Herramientas manuales y eléctricas: FAM-06 (Herramientas y equipos técnicos).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CAPÍTULO III — VIDA ÚTIL DE LOS EFECTOS

Artículo 6°. Vida útil estándar.
La vida útil de los efectos se establece en años según la siguiente tabla:

  ARMAMENTO:
    - Fusil FAL / FN FALO: 20 años
    - Pistola 9mm: 15 años
    - Ametralladora MAG: 20 años

  VEHÍCULOS:
    - Vehículo liviano 4x4: 10 años o 150.000 km
    - Camión de carga media: 12 años o 200.000 km
    - Motocicleta: 8 años o 80.000 km

  EQUIPO INDIVIDUAL DE CAMPAÑA:
    - Bolsa de dormir: 7 años
    - Colchoneta aislante: 5 años
    - Mochila reglamentaria: 8 años
    - Cantimplora: 10 años

  EQUIPO COLECTIVO DE CAMPAÑA:
    - Carpa individual: 8 años
    - Carpa colectiva (10 plazas): 10 años
    - Carpa de sanidad: 10 años
    - Cocineta de campaña: 12 años

  COMUNICACIONES:
    - Radio portátil: 8 años
    - Equipo HF fijo: 12 años

  HERRAMIENTAS:
    - Herramienta manual: 10 años
    - Herramienta eléctrica portátil: 6 años

Artículo 7°. Extensión de vida útil.
A solicitud fundada de la unidad, la Dirección de Logística podrá autorizar una extensión de hasta el 30% de la vida útil estándar, siempre que el efecto supere la revisión técnica correspondiente y no comprometa la seguridad del personal.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CAPÍTULO IV — DEPRECIACIÓN

Artículo 8°. Método de depreciación.
Se aplica el método de depreciación lineal. El valor de depreciación anual se calcula según la fórmula:

  Depreciación anual = (Valor de adquisición — Valor residual) / Vida útil en años

Artículo 9°. Valor residual.
El valor residual al término de la vida útil es del 10% del valor de adquisición actualizado para todos los efectos, con excepción de los vehículos cuyo valor residual es del 15%.

Artículo 10°. Criterio para depreciar un elemento.
La depreciación de un efecto procede cuando:
a) Se ha cumplido el 100% de la vida útil establecida en el Artículo 6°.
b) El efecto ha sufrido daño que supera el 60% de su valor actualizado, certificado por pericial técnica.
c) La reparación no es técnicamente factible o su costo supera el 50% del valor de reposición.
d) El efecto resulta obsoleto por cambio de doctrina o tecnología, previa resolución de la autoridad competente.

Artículo 11°. Procedimiento de depreciación.
La unidad que propone depreciar un efecto debe:
1. Confeccionar un Acta de Revista Técnica firmada por el oficial técnico responsable.
2. Completar el Formulario DL-04 con los datos del efecto, antigüedad, estado de conservación y fundamento de la baja.
3. Elevar expediente a la Dirección de Logística para su aprobación.
4. La Dirección de Logística emite resolución en un plazo no mayor a 30 días hábiles.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CAPÍTULO V — ACTUALIZACIÓN DE ARANCELES

Artículo 12°. Periodicidad de actualización.
Los aranceles se actualizan con carácter anual, al 1° de enero de cada año.

Artículo 13°. Criterio de actualización por inflación.
La actualización de aranceles por inflación se realiza aplicando el Índice de Precios al Consumidor (IPC) publicado por el INDEC correspondiente al año calendario inmediato anterior. La fórmula es:

  Arancel actualizado = Arancel vigente × (1 + variación IPC anual)

Artículo 14°. Autorización de la actualización.
La actualización de aranceles requiere:
a) Resolución de la Dirección de Logística aprobando los nuevos valores.
b) Publicación en el Boletín Institucional con al menos 30 días de anticipación a la fecha de vigencia.
c) Comunicación a todas las unidades administradoras mediante orden de servicio.

Artículo 15°. Actualización extraordinaria.
En caso de variación abrupta de precios superior al 30% en un semestre, la Dirección de Logística puede disponer una actualización extraordinaria fuera del ciclo anual, con aprobación del Jefe de Estado Mayor General.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CAPÍTULO VI — ELEMENTOS NO PREVISTOS EN LA DIRECTIVA

Artículo 16°. Procedimiento para efectos no previstos.
Cuando se incorpore al patrimonio un efecto que no tenga familia logística ni vida útil asignada en la presente directiva, la unidad administradora debe:
1. Identificar el efecto con la mayor precisión posible (descripción, marca, modelo, NSN si corresponde).
2. Consultar a la Dirección de Logística mediante nota formal solicitando clasificación y vida útil provisional.
3. La Dirección de Logística emite respuesta en un plazo de 15 días hábiles.
4. Si la situación es recurrente, la Dirección de Logística puede actualizar esta directiva incorporando la nueva categoría.

Artículo 17°. Clasificación provisional.
En caso urgente, la unidad puede asignar provisionalmente el efecto a la familia logística más afín, documentando la decisión y notificando a la Dirección de Logística dentro de los 5 días hábiles.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CAPÍTULO VII — DISPOSICIONES FINALES

Artículo 18°. Derogación.
Queda derogada la Directiva Técnica DT-LOG-001 versión 2.0 y toda norma que se oponga a la presente.

Artículo 19°. Vigencia.
La presente directiva entra en vigencia a partir del 1° de enero de 2024.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ANEXO A — FORMULARIO DL-04 (Solicitud de baja de efecto)
[Formulario disponible en el sistema de gestión documental institucional]

ANEXO B — TABLA COMPLETA DE ARANCELES
[Tabla actualizada al 01 ENE 2024 — disponible en el portal de intendencia]

ANEXO C — LISTADO DE EFECTOS POR FAMILIA LOGÍSTICA
[Listado completo de 847 ítems clasificados por familia]
`.trim(),
}
