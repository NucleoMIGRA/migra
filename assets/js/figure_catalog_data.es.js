window.dataMigraFigureCatalog = {
  casen: {
    id: "casen",
    label: "CASEN",
    title: "CASEN",
    summary: "Indicadores sobre condiciones de vida, territorio y brechas socioeconómicas en población migrante y chilena.",
    href: "fuentes/casen.html",
    groups: [
      {
        id: "serie-completa",
        label: "Serie completa",
        title: "Serie completa",
        description: "Evolución en el tiempo de los principales indicadores demográficos, educativos y laborales comparables en CASEN.",
        caption: "Fuente: Elaboración propia con datos de CASEN.",
        figures: [
          { id: "casen_01", number: "1", src: "assets/figures/casen/figura_01_stock_migrantes.png", title: "Stock de población migrante", meta: "Evolución del peso de la población migrante en la población total.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/casen/figura_01_stock_migrantes.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/casen.R" },
          { id: "casen_02", number: "2", src: "assets/figures/casen/figura_02_participacion_laboral.png", title: "Participación laboral", meta: "Comparación de la participación laboral entre población migrante y chilena.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/casen/figura_02_participacion_laboral.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/casen.R" },
          { id: "casen_03", number: "3", src: "assets/figures/casen/figura_03_tasa_desocupacion.png", title: "Tasa de desocupación", meta: "Comparación de la desocupación entre población migrante y chilena dentro de la fuerza de trabajo.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/casen/figura_03_tasa_desocupacion.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/casen.R" },
          { id: "casen_04", number: "4", src: "assets/figures/casen/figura_04_ingreso_laboral_total.png", title: "Ingreso laboral total promedio", meta: "Comparación del ingreso laboral total promedio entre población migrante y chilena.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/casen/figura_04_ingreso_laboral_total.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/casen.R" },
          { id: "casen_05", number: "5", src: "assets/figures/casen/figura_05_horas.png", title: "Horas habituales trabajadas", meta: "Promedio semanal de horas trabajadas según condición migratoria.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/casen/figura_05_horas.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/casen.R" },
          { id: "casen_06", number: "6", src: "assets/figures/casen/figura_06_contrato.png", title: "Condición contractual", meta: "Proporción de personas ocupadas con contrato de trabajo.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/casen/figura_06_contrato.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/casen.R" },
          { id: "casen_07", number: "7", src: "assets/figures/casen/figura_07_salario_hora.png", title: "Salario por hora", meta: "Comparación del ingreso horario promedio entre migrantes y chilenos.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/casen/figura_07_salario_hora.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/casen.R" },
          { id: "casen_08", number: "8", src: "assets/figures/casen/figura_08_escolaridad.png", title: "Escolaridad promedio", meta: "Años promedio de escolaridad en población de 25 a 50 años.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/casen/figura_08_escolaridad.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/casen.R" },
          { id: "casen_09", number: "9", src: "assets/figures/casen/figura_09_pobreza_multi.png", title: "Pobreza multidimensional", meta: "Incidencia de pobreza multidimensional por condición migratoria.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/casen/figura_09_pobreza_multi.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/casen.R" },
        ]
      },
      {
        id: "casen-2024",
        label: "CASEN 2024",
        title: "Último año disponible",
        description: "Caracterización reciente de la población migrante en la edición 2024, desde la distribución territorial hasta brechas habitacionales y perfil socioeconómico.",
        figures: [
          { id: "casen_10", number: "10", src: "assets/figures/casen/figura_10_migrantes_region.png", title: "Población migrante por región", meta: "Distribución regional de la población migrante en el último año disponible.", caption: "Fuente: Elaboración propia con datos de CASEN.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/casen/figura_10_migrantes_region.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/casen.R" },
          { id: "casen_11", number: "11", src: "assets/figures/casen/figura_11_mapa_comunal_migrantes.png", title: "Mapa comunal de población migrante", meta: "Distribución territorial comunal de la población migrante en el último año disponible.", caption: "Fuente: Elaboración propia con panel armonizado CASEN 2024.", cardClass: "figure-card-map", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/casen/figura_11_mapa_comunal_migrantes.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/casen.R" },
          { id: "casen_12", number: "12", src: "assets/figures/casen/figura_12_hacinamiento.png", title: "Distribución según nivel de hacinamiento", meta: "Comparación entre población migrante y chilena según condiciones habitacionales.", caption: "Fuente: Elaboración propia con datos de CASEN.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/casen/figura_12_hacinamiento.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/casen.R" },
          { id: "casen_13", number: "13", src: "assets/figures/casen/figura_13_rural.png", title: "Distribución urbano-rural", meta: "Participación relativa de la población residente en zonas rurales.", caption: "Fuente: Elaboración propia con datos de CASEN.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/casen/figura_13_rural.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/casen.R" },
          { id: "casen_14", number: "14", src: "assets/figures/casen/figura_14_migrantes_quintil.png", title: "Distribución por quintil", meta: "Participación de la población migrante según quintil de ingreso.", caption: "Fuente: Elaboración propia con datos de CASEN.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/casen/figura_14_migrantes_quintil.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/casen.R" },
          { id: "casen_15", number: "15", src: "assets/figures/casen/figura_15_educ_sup_25_50.png", title: "Educación superior entre 25 y 50 años", meta: "Comparación entre población migrante y chilena en edades centrales.", caption: "Fuente: Elaboración propia con datos de CASEN.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/casen/figura_15_educ_sup_25_50.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/casen.R" },
          { id: "casen_16", number: "16", src: "assets/figures/casen/figura_16_piramide_migrantes_2024.png", title: "Pirámide poblacional de migrantes", meta: "Estructura por edad y sexo de la población migrante en el último año disponible.", caption: "Fuente: Elaboración propia con datos de CASEN.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/casen/figura_16_piramide_migrantes_2024.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/casen.R" },
          { id: "casen_17", number: "17", src: "assets/figures/casen/figura_17_piramide_nativos_2024.png", title: "Pirámide poblacional de chilenos", meta: "Estructura por edad y sexo de la población chilena en el último año disponible.", caption: "Fuente: Elaboración propia con datos de CASEN.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/casen/figura_17_piramide_nativos_2024.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/casen.R" },
          { id: "casen_18", number: "18", src: "assets/figures/casen/figura_18_perfil_socioeconomico_2024.png", title: "Perfil comparado de integración socioeconómica", meta: "Educación superior, participación laboral y contrato entre ocupados para población migrante y chilena.", caption: "Fuente: Elaboración propia con panel armonizado CASEN 2024. Se excluyen casos sin clasificación migratoria; las estimaciones de cada grupo conservan su denominador válido.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/casen/figura_18_perfil_socioeconomico_2024.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/casen.R" },
          { id: "casen_19", number: "19", src: "assets/figures/casen/figura_19_condiciones_vida_2024.png", title: "Condiciones de vida y territorio", meta: "Brechas en pobreza multidimensional, hacinamiento y residencia rural.", caption: "Fuente: Elaboración propia con panel armonizado CASEN 2024. Se excluyen casos sin clasificación migratoria; las estimaciones de cada grupo conservan su denominador válido.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/casen/figura_19_condiciones_vida_2024.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/casen.R" },
          { id: "casen_20", number: "20", src: "assets/figures/casen/figura_20_regiones_migrantes_2024.png", title: "Regiones con mayor número de migrantes", meta: "Número estimado de migrantes y proporción sobre la población regional.", caption: "Fuente: Elaboración propia con panel armonizado CASEN 2024.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/casen/figura_20_regiones_migrantes_2024.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/casen.R" },
          { id: "casen_21", number: "21", src: "assets/figures/casen/figura_21_piramide_migrantes_2024.png", title: "Estructura por sexo y edad de la población migrante", meta: "Pirámide poblacional de la población migrante basada en factores de expansión.", caption: "Fuente: Elaboración propia con panel armonizado CASEN 2024.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/casen/figura_21_piramide_migrantes_2024.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/casen.R" },
        ]
      }
    ]
  },
  snm: {
    id: "snm",
    label: "SNM",
    title: "Servicio Nacional de Migraciones",
    summary: "Registros administrativos sobre residencias, resultados de tramitación y perfiles de actividad.",
    href: "fuentes/snm.html",
    groups: [
      {
        id: "residencias-temporales",
        label: "Residencias temporales",
        title: "Residencias temporales",
        description: "Solicitudes, resoluciones y perfiles recientes de la residencia temporal en el ciclo administrativo actual.",
        caption: "Fuente: Elaboración propia con datos del Servicio Nacional de Migraciones.",
        figures: [
          { id: "snm_01", number: "1", src: "assets/figures/snm/figura_01_rt_solicitudes.png", title: "Solicitudes de residencia temporal", meta: "Evolución del número de solicitudes de residencia temporal.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/snm/figura_01_rt_solicitudes.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/snm.R" },
          { id: "snm_02", number: "2", src: "assets/figures/snm/figura_02_rt_aprobadas.png", title: "Residencias temporales aprobadas", meta: "Evolución anual de residencias temporales aprobadas.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/snm/figura_02_rt_aprobadas.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/snm.R" },
          { id: "snm_03", number: "3", src: "assets/figures/snm/figura_03_rt_resueltas_resultado.png", title: "Residencias temporales resueltas por resultado", meta: "Distribución de resultados en las solicitudes de residencia temporal resueltas.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/snm/figura_03_rt_resueltas_resultado.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/snm.R" },
          { id: "snm_04", number: "4", src: "assets/figures/snm/figura_04_origen_solicitud_rt.png", title: "Origen de la solicitud temporal", meta: "Distribución por vía de ingreso de la solicitud temporal.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/snm/figura_04_origen_solicitud_rt.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/snm.R" },
          { id: "snm_05", number: "5", src: "assets/figures/snm/figura_05_rt_beneficios_2025.png", title: "Beneficios principales en residencia temporal", meta: "Distribución de los principales beneficios otorgados en residencia temporal.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/snm/figura_05_rt_beneficios_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/snm.R" },
          { id: "snm_06", number: "6", src: "assets/figures/snm/figura_06_rt_nacionalidades_2025.png", title: "Nacionalidades principales en residencia temporal", meta: "Ranking de nacionalidades en las residencias temporales aprobadas del último año disponible.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/snm/figura_06_rt_nacionalidades_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/snm.R" },
          { id: "snm_07", number: "7", src: "assets/figures/snm/figura_07_rt_actividad_distribucion.png", title: "Actividad principal en residencias temporales aprobadas", meta: "Distribución porcentual de actividades entre residencias temporales aprobadas.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/snm/figura_07_rt_actividad_distribucion.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/snm.R" },
        ]
      },
      {
        id: "residencias-definitivas",
        label: "Residencias definitivas",
        title: "Residencias definitivas",
        description: "Resultados, composición y distribución territorial de la residencia definitiva dentro del proceso migratorio regular.",
        caption: "Fuente: Elaboración propia con datos del Servicio Nacional de Migraciones.",
        figures: [
          { id: "snm_08", number: "8", src: "assets/figures/snm/figura_08_rd_solicitudes.png", title: "Solicitudes de residencia definitiva", meta: "Evolución del número de solicitudes de residencia definitiva.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/snm/figura_08_rd_solicitudes.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/snm.R" },
          { id: "snm_09", number: "9", src: "assets/figures/snm/figura_09_rd_aprobadas.png", title: "Residencias definitivas aprobadas", meta: "Evolución anual de residencias definitivas aprobadas.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/snm/figura_09_rd_aprobadas.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/snm.R" },
          { id: "snm_10", number: "10", src: "assets/figures/snm/figura_10_rd_resueltas_resultado.png", title: "Residencias definitivas resueltas por resultado", meta: "Otorgadas, rechazadas y archivadas en residencia definitiva.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/snm/figura_10_rd_resueltas_resultado.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/snm.R" },
          { id: "snm_11", number: "11", src: "assets/figures/snm/figura_11_rd_actividad_distribucion.png", title: "Actividad principal en residencias definitivas aprobadas", meta: "Distribución porcentual de actividades entre quienes obtienen residencia definitiva.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/snm/figura_11_rd_actividad_distribucion.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/snm.R" },
          { id: "snm_12", number: "12", src: "assets/figures/snm/figura_12_rd_regiones_2025.png", title: "Residencias definitivas aprobadas por región", meta: "Distribución regional del último año disponible, en orden norte-sur.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/snm/figura_12_rd_regiones_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/snm.R" },
          { id: "snm_13", number: "13", src: "assets/figures/snm/figura_13_sexo_residencias_favorables_2025.png", title: "Sexo en residencias favorables", meta: "Composición por sexo en resultados favorables.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/snm/figura_13_sexo_residencias_favorables_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/snm.R" },
          { id: "snm_14", number: "14", src: "assets/figures/snm/figura_14_tasa_aprobacion.png", title: "Tasa de aprobación", meta: "Comparación de la tasa de aprobación por tipo de residencia.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/snm/figura_14_tasa_aprobacion.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/snm.R" },
        ]
      },
      {
        id: "otros-procesos",
        label: "Otros procesos",
        title: "Refugio y otros procesos",
        description: "Lectura complementaria sobre solicitudes y resoluciones de refugio dentro de la administración migratoria reciente.",
        caption: "Fuente: Elaboración propia con datos del Servicio Nacional de Migraciones.",
        figures: [
          { id: "snm_15", number: "15", src: "assets/figures/snm/figura_15_refugio_series.png", title: "Serie de refugio", meta: "Solicitudes y resultados del sistema de refugio.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/snm/figura_15_refugio_series.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/snm.R" },
          { id: "snm_16", number: "16", src: "assets/figures/snm/figura_16_refugio_nacionalidades_2025.png", title: "Nacionalidades principales en refugio", meta: "Distribución por nacionalidad de las resoluciones de refugio del último año disponible.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/snm/figura_16_refugio_nacionalidades_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/snm.R" },
        ]
      }
    ]
  },
  epe: {
    id: "epe",
    label: "EPE / INE-SNM",
    title: "Estimación de Población Extranjera",
    summary: "Magnitud, composición por sexo y aproximación al componente irregular en la estimación oficial.",
    href: "fuentes/epe_ine.html",
    groups: [
      {
        id: "evolucion-stock",
        label: "Evolución del stock",
        title: "Evolución del stock",
        description: "Trayectoria del volumen estimado de población extranjera y cambio en la composición por sexo y nacionalidad.",
        caption: "Fuente: Elaboración propia con datos INE-SNM.",
        figures: [
          { id: "epe_01", number: "1", src: "assets/figures/epe_ine_snm/figura_01_stock_nacional.png", title: "Población extranjera estimada en Chile", meta: "Evolución anual del stock total estimado.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/epe_ine_snm/figura_01_stock_nacional.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/epe_ine_snm.R" },
          { id: "epe_02", number: "2", src: "assets/figures/epe_ine_snm/figura_02_stock_por_sexo.png", title: "Población extranjera estimada por sexo", meta: "Serie anual por sexo.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/epe_ine_snm/figura_02_stock_por_sexo.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/epe_ine_snm.R" },
          { id: "epe_03", number: "3", src: "assets/figures/epe_ine_snm/figura_03_principales_nacionalidades_2023.png", title: "Principales nacionalidades", meta: "Participación relativa de los principales países de origen.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/epe_ine_snm/figura_03_principales_nacionalidades_2023.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/epe_ine_snm.R" },
          { id: "epe_04", number: "4", src: "assets/figures/epe_ine_snm/figura_04_series_principales_paises.png", title: "Series de principales países", meta: "Evolución conjunta de las principales nacionalidades.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/epe_ine_snm/figura_04_series_principales_paises.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/epe_ine_snm.R" },
        ]
      },
      {
        id: "distribucion-territorial",
        label: "Distribución territorial",
        title: "Distribución territorial",
        description: "Concentración regional y comunal de la población extranjera estimada, desde la distribución general hasta la concentración en comunas específicas.",
        caption: "Fuente: Elaboración propia con datos INE-SNM.",
        figures: [
          { id: "epe_05", number: "5", src: "assets/figures/epe_ine_snm/figura_05_distribucion_regional_2023.png", title: "Distribución regional 2023", meta: "Distribución regional de la población extranjera en orden norte-sur.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/epe_ine_snm/figura_05_distribucion_regional_2023.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/epe_ine_snm.R" },
          { id: "epe_06", number: "6", src: "assets/figures/epe_ine_snm/figura_06_cambio_regional.png", title: "Cambio regional acumulado", meta: "Variación absoluta entre el primer y el último año disponible.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/epe_ine_snm/figura_06_cambio_regional.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/epe_ine_snm.R" },
          { id: "epe_07", number: "7", src: "assets/figures/epe_ine_snm/figura_07_top_comunas_2023.png", title: "Comunas con mayor población extranjera estimada", meta: "Ranking comunal según número estimado de personas extranjeras.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/epe_ine_snm/figura_07_top_comunas_2023.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/epe_ine_snm.R" },
          { id: "epe_08", number: "8", src: "assets/figures/epe_ine_snm/figura_08_concentracion_comunal_2023.png", title: "Concentración comunal del stock estimado", meta: "Síntesis territorial complementaria del stock estimado.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/epe_ine_snm/figura_08_concentracion_comunal_2023.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/epe_ine_snm.R" },
        ]
      },
      {
        id: "perfil-demografico",
        label: "Perfil demográfico",
        title: "Perfil demográfico",
        description: "Estructura por sexo y edad de la población extranjera estimada y peso relativo de niñas, niños y adolescentes.",
        caption: "Fuente: Elaboración propia con datos INE-SNM.",
        figures: [
          { id: "epe_09", number: "9", src: "assets/figures/epe_ine_snm/figura_09_edad_sexo_2023.png", title: "Estructura por sexo y edad", meta: "Pirámide demográfica de la población extranjera estimada en el último año disponible.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/epe_ine_snm/figura_09_edad_sexo_2023.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/epe_ine_snm.R" },
          { id: "epe_10", number: "10", src: "assets/figures/epe_ine_snm/figura_10_nna_por_pais_2023.png", title: "Niñas, niños y adolescentes por nacionalidad", meta: "Participación de 0 a 19 años dentro de cada nacionalidad.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/epe_ine_snm/figura_10_nna_por_pais_2023.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/epe_ine_snm.R" },
        ]
      },
      {
        id: "componente-irregular",
        label: "Componente irregular",
        title: "Componente irregular",
        description: "Bloque final sobre el componente irregular dentro del stock estimado, primero por nacionalidad y luego por territorio.",
        caption: "Fuente: Elaboración propia con datos INE-SNM.",
        figures: [
          { id: "epe_11", number: "11", src: "assets/figures/epe_ine_snm/figura_11_irregular_pais_2023.png", title: "Componente irregular por país", meta: "Peso relativo del componente irregular según nacionalidad en la estimación disponible.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/epe_ine_snm/figura_11_irregular_pais_2023.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/epe_ine_snm.R" },
          { id: "epe_12", number: "12", src: "assets/figures/epe_ine_snm/figura_12_irregular_region_2023.png", title: "Componente irregular por región", meta: "Participación y volumen de población irregular en regiones con estimación disponible.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/epe_ine_snm/figura_12_irregular_region_2023.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/epe_ine_snm.R" },
        ]
      }
    ]
  },
  censo: {
    id: "censo",
    label: "Censo",
    title: "Censo",
    summary: "Comparaciones entre censos y estructura demográfica de la población nacida fuera de Chile.",
    href: "fuentes/censo.html",
    groups: [
      {
        id: "tamano-territorio",
        label: "Tamaño y distribución territorial",
        title: "Tamaño y distribución territorial",
        description: "Magnitud y distribución territorial de la población nacida fuera de Chile en el Censo 2024.",
        caption: "Fuente: Elaboración propia con microdatos oficiales del Censo 2024.",
        figures: [
          { id: "censo_01", number: "1", src: "assets/figures/censo/figura_01_region_migrantes_2024.png", title: "Población migrante por región 2024", meta: "Distribución regional de la población nacida fuera de Chile en 2024.", caption: "Fuente: Elaboración propia con microdatos oficiales del Censo 2024.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/censo/figura_01_region_migrantes_2024.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/censo.R" },
          { id: "censo_02", number: "2", src: "assets/figures/censo/figura_02_top_comunas_2024.png", title: "Comunas con mayor población migrante 2024", meta: "Ranking comunal según número de personas migrantes en 2024.", caption: "Fuente: Elaboración propia con microdatos oficiales del Censo 2024.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/censo/figura_02_top_comunas_2024.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/censo.R" },
        ]
      },
      {
        id: "perfil-demografico",
        label: "Perfil demográfico",
        title: "Perfil demográfico",
        description: "Luego, estructura por sexo, edad y llegada a Chile para describir la composición reciente de la población migrante.",
        caption: "Fuente: Elaboración propia con microdatos oficiales de los censos de población y vivienda 2017 y 2024.",
        figures: [
          { id: "censo_03", number: "3", src: "assets/figures/censo/figura_03_piramide_migrante_2024.png", title: "Pirámide migrante 2024", meta: "Estructura por sexo y edad de la población nacida fuera de Chile en 2024.", caption: "Fuente: Elaboración propia con microdatos oficiales del Censo 2024.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/censo/figura_03_piramide_migrante_2024.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/censo.R" },
          { id: "censo_04", number: "4", src: "assets/figures/censo/figura_04_sexo_migrantes_2024.png", title: "Sexo de la población migrante 2024", meta: "Composición por sexo de la población nacida fuera de Chile en 2024.", caption: "Fuente: Elaboración propia con microdatos oficiales del Censo 2024.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/censo/figura_04_sexo_migrantes_2024.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/censo.R" },
          { id: "censo_05", number: "5", src: "assets/figures/censo/figura_05_estructura_etaria_migrante_2024.png", title: "Estructura etaria 2024", meta: "Grandes tramos de edad de la población nacida fuera de Chile en 2024.", caption: "Fuente: Elaboración propia con microdatos oficiales del Censo 2024.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/censo/figura_05_estructura_etaria_migrante_2024.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/censo.R" },
          { id: "censo_06", number: "6", src: "assets/figures/censo/figura_06_periodo_llegada_2024.png", title: "Periodo de llegada a Chile", meta: "Cohortes de llegada observadas en 2024.", caption: "Fuente: Elaboración propia con microdatos oficiales del Censo 2024.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/censo/figura_06_periodo_llegada_2024.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/censo.R" },
          { id: "censo_07", number: "7", src: "assets/figures/censo/figura_07_sexo_migrantes_2017_2024.png", title: "Composición por sexo de la población migrante", meta: "Comparación entre 2017 y 2024.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/censo/figura_07_sexo_migrantes_2017_2024.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/censo.R" },
          { id: "censo_08", number: "8", src: "assets/figures/censo/figura_08_estructura_etaria_migrante_2017_2024.png", title: "Estructura etaria de la población migrante", meta: "Comparación entre 2017 y 2024.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/censo/figura_08_estructura_etaria_migrante_2017_2024.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/censo.R" },
        ]
      },
      {
        id: "capital-humano-hogares",
        label: "Capital humano y hogares",
        title: "Capital humano y hogares",
        description: "Una lectura de escolaridad, hogares y vínculos familiares para entender brechas y composición social de la población migrante.",
        caption: "Fuente: Elaboración propia con microdatos oficiales de los censos de población y vivienda 2017 y 2024.",
        figures: [
          { id: "censo_09", number: "9", src: "assets/figures/censo/figura_09_escolaridad_promedio_25_50.png", title: "Escolaridad promedio 25-50", meta: "Comparación por lugar de nacimiento.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/censo/figura_09_escolaridad_promedio_25_50.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/censo.R" },
          { id: "censo_10", number: "10", src: "assets/figures/censo/figura_10_educacion_superior_25_50.png", title: "Educación superior 25-50", meta: "Comparación por lugar de nacimiento.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/censo/figura_10_educacion_superior_25_50.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/censo.R" },
          { id: "censo_11", number: "11", src: "assets/figures/censo/figura_11_escolaridad_25_50_2024.png", title: "Escolaridad 25-50 en 2024", meta: "Promedio de años de estudio.", caption: "Fuente: Elaboración propia con microdatos oficiales del Censo 2024.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/censo/figura_11_escolaridad_25_50_2024.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/censo.R" },
          { id: "censo_12", number: "12", src: "assets/figures/censo/figura_12_educacion_superior_2024.png", title: "Educación superior en 2024", meta: "Personas de 25 a 50 años con educación superior.", caption: "Fuente: Elaboración propia con microdatos oficiales del Censo 2024.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/censo/figura_12_educacion_superior_2024.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/censo.R" },
          { id: "censo_13", number: "13", src: "assets/figures/censo/figura_13_hogares_con_migrantes.png", title: "Hogares con al menos una persona migrante", meta: "Cambio entre 2017 y 2024.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/censo/figura_13_hogares_con_migrantes.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/censo.R" },
          { id: "censo_14", number: "14", src: "assets/figures/censo/figura_14_jefatura_hogar_migrante.png", title: "Hogares con jefatura migrante", meta: "Cambio entre 2017 y 2024.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/censo/figura_14_jefatura_hogar_migrante.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/censo.R" },
          { id: "censo_15", number: "15", src: "assets/figures/censo/figura_15_hijos_promedio_mujeres_18_50.png", title: "Hijos promedio en mujeres de 18 a 50 años", meta: "Comparación por lugar de nacimiento.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/censo/figura_15_hijos_promedio_mujeres_18_50.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/censo.R" },
          { id: "censo_16", number: "16", src: "assets/figures/censo/figura_16_hijo_nacido_en_chile_2017.png", title: "Mujeres con hijo nacido en Chile", meta: "Proporción observada entre mujeres migrantes en el Censo 2017.", caption: "Fuente: Elaboración propia con microdatos oficiales del Censo 2017.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/censo/figura_16_hijo_nacido_en_chile_2017.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/censo.R" },
          { id: "censo_17", number: "17", src: "assets/figures/censo/figura_17_urbano_rural_2017_2024.png", title: "Distribución urbano-rural", meta: "Comparación por lugar de nacimiento.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/censo/figura_17_urbano_rural_2017_2024.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/censo.R" },
        ]
      },
      {
        id: "paises-nacimiento",
        label: "Países de nacimiento",
        title: "Países de nacimiento",
        description: "Después, la composición nacional de la población nacida fuera de Chile en ambos censos y en cada fotografía censal.",
        figures: [
          { id: "censo_18", number: "18", src: "assets/figures/censo/figura_18_principales_paises_2017.png", title: "Principales países 2017", meta: "Países de nacimiento en el Censo 2017.", caption: "Fuente: Elaboración propia con microdatos oficiales del Censo 2017.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/censo/figura_18_principales_paises_2017.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/censo.R" },
          { id: "censo_19", number: "19", src: "assets/figures/censo/figura_19_principales_paises_2024.png", title: "Principales países 2024", meta: "Países de nacimiento en el Censo 2024.", caption: "Fuente: Elaboración propia con microdatos oficiales del Censo 2024.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/censo/figura_19_principales_paises_2024.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/censo.R" },
        ]
      },
      {
        id: "comparaciones-historicas",
        label: "Comparaciones históricas",
        title: "Comparaciones históricas",
        description: "La sección cierra con figuras específicas del Censo 2017 para completar la comparación histórica de largo plazo.",
        caption: "Fuente: Elaboración propia con microdatos oficiales del Censo 2017.",
        figures: [
          { id: "censo_20", number: "20", src: "assets/figures/censo/figura_20_piramide_migrante_2017.png", title: "Pirámide migrante 2017", meta: "Estructura por sexo y edad de la población migrante en 2017.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/censo/figura_20_piramide_migrante_2017.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/censo.R" },
          { id: "censo_21", number: "21", src: "assets/figures/censo/figura_21_escolaridad_25_50_2017.png", title: "Escolaridad 25-50 en 2017", meta: "Promedio de años de estudio.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/censo/figura_21_escolaridad_25_50_2017.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/censo.R" },
          { id: "censo_22", number: "22", src: "assets/figures/censo/figura_22_educacion_superior_2017.png", title: "Educación superior en 2017", meta: "Personas de 25 a 50 años con educación superior.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/censo/figura_22_educacion_superior_2017.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/censo.R" },
        ]
      }
    ]
  },
  mineduc: {
    id: "mineduc",
    label: "MINEDUC",
    title: "Ministerio de Educación",
    summary: "Matrícula escolar y educación parvularia migrante a partir de registros administrativos y datos vía Transparencia.",
    href: "fuentes/mineduc.html",
    groups: [
      {
        id: "evolucion-nacional",
        label: "Evolución nacional",
        title: "Evolución nacional",
        description: "Primero, una lectura del crecimiento de la matrícula migrante y su distribución entre dependencias y niveles educativos.",
        caption: "Fuente: Elaboración propia con datos de matrícula por estudiante del MINEDUC.",
        figures: [
          { id: "mineduc_01", number: "1", src: "assets/figures/mineduc/figura_01_evolucion_matricula_migrante_2016_2025.png", title: "Evolución de la matrícula migrante en Chile, 2016-2025", meta: "Número de estudiantes migrantes y porcentaje sobre la matrícula total escolar.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/mineduc/figura_01_evolucion_matricula_migrante_2016_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/mineduc.R" },
          { id: "mineduc_02", number: "2", src: "assets/figures/mineduc/figura_02_matricula_migrante_dependencia_2016_2025.png", title: "Matrícula migrante por dependencia administrativa, 2016-2025", meta: "Número y participación de estudiantes migrantes según dependencia del establecimiento.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/mineduc/figura_02_matricula_migrante_dependencia_2016_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/mineduc.R" },
          { id: "mineduc_03", number: "3", src: "assets/figures/mineduc/figura_03_matricula_migrante_niveles_2016_2025.png", title: "Matrícula migrante por nivel educativo, 2016-2025", meta: "Evolución del número y porcentaje de estudiantes migrantes por nivel educativo.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/mineduc/figura_03_matricula_migrante_niveles_2016_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/mineduc.R" },
        ]
      },
      {
        id: "distribucion-territorial",
        label: "Distribución territorial",
        title: "Distribución territorial",
        description: "Luego, la localización regional, comunal y escolar de la matrícula migrante en el sistema educativo.",
        caption: "Fuente: Elaboración propia con datos de matrícula por estudiante del MINEDUC.",
        figures: [
          { id: "mineduc_04", number: "4", src: "assets/figures/mineduc/figura_04_porcentaje_matricula_migrante_region_2025.png", title: "Porcentaje de matrícula migrante por región, 2025", meta: "Peso de la matrícula migrante sobre la matrícula total regional.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/mineduc/figura_04_porcentaje_matricula_migrante_region_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/mineduc.R" },
          { id: "mineduc_05", number: "5", src: "assets/figures/mineduc/figura_05_comunas_mayor_matricula_migrante_2025.png", title: "Comunas con mayor matrícula migrante, 2025", meta: "Ranking comunal según número absoluto de estudiantes migrantes.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/mineduc/figura_05_comunas_mayor_matricula_migrante_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/mineduc.R" },
          { id: "mineduc_06", number: "6", src: "assets/figures/mineduc/figura_06_concentracion_escolar_migrante_2025.png", title: "Concentración escolar de estudiantes migrantes, 2025", meta: "Distribución de establecimientos según porcentaje de matrícula migrante.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/mineduc/figura_06_concentracion_escolar_migrante_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/mineduc.R" },
        ]
      },
      {
        id: "perfil-estudiantes",
        label: "Perfil de estudiantes",
        title: "Perfil de estudiantes",
        description: "Después, composición por nacionalidad y estructura educativa de los estudiantes migrantes dentro del sistema escolar.",
        caption: "Fuente: Elaboración propia con datos de matrícula por estudiante del MINEDUC.",
        figures: [
          { id: "mineduc_07", number: "7", src: "assets/figures/mineduc/figura_07_principales_paises_2025.png", title: "Principales países de origen de estudiantes migrantes, 2025", meta: "Ranking de países de origen de la matrícula migrante en el último año disponible.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/mineduc/figura_07_principales_paises_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/mineduc.R" },
          { id: "mineduc_08", number: "8", src: "assets/figures/mineduc/figura_08_composicion_nacionalidad_2016_2025.png", title: "Distribución de estudiantes migrantes por nacionalidad, 2016 y 2025", meta: "Comparación entre el primer y el último año disponible.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/mineduc/figura_08_composicion_nacionalidad_2016_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/mineduc.R" },
          { id: "mineduc_09", number: "9", src: "assets/figures/mineduc/figura_09_piramide_educativa_2025.png", title: "Pirámide educativa por sexo y condición migratoria, 2025", meta: "Comparación de la estructura por curso y sexo entre estudiantes migrantes y nacionales.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/mineduc/figura_09_piramide_educativa_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/mineduc.R" },
        ]
      },
      {
        id: "educacion-parvularia",
        label: "Educación parvularia",
        title: "Educación parvularia (JUNJI)",
        description: "La sección cierra con primera infancia: crecimiento, evolución y composición territorial y nacional de la matrícula migrante en JUNJI.",
        figures: [
          { id: "mineduc_10", number: "10", src: "assets/figures/mineduc/figura_10_junji_crecimiento_matricula_migrante_2011_2025.png", title: "Crecimiento de la matrícula migrante en JUNJI, 2011 y 2025", meta: "Porcentaje de párvulos migrantes sobre la matrícula total y composición por nacionalidad en ambos años.", caption: "Fuente: Elaboración propia con datos JUNJI obtenidos vía Transparencia.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/mineduc/figura_10_junji_crecimiento_matricula_migrante_2011_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/mineduc.R" },
          { id: "mineduc_11", number: "11", src: "assets/figures/mineduc/figura_11_junji_evolucion_matricula_migrante_2011_2025.png", title: "Evolución de la matrícula migrante JUNJI, 2011-2025", meta: "Número de párvulos migrantes y porcentaje sobre la matrícula total observada en la base.", caption: "Fuente: Elaboración propia con datos JUNJI obtenidos vía Transparencia.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/mineduc/figura_11_junji_evolucion_matricula_migrante_2011_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/mineduc.R" },
          { id: "mineduc_12", number: "12", src: "assets/figures/mineduc/figura_12_junji_porcentaje_migrante_region_2025.png", title: "Porcentaje de matrícula migrante JUNJI por región, 2025", meta: "Comparación territorial del peso de la matrícula migrante dentro de la matrícula parvularia observada por región.", caption: "Fuente: Elaboración propia con datos JUNJI obtenidos vía Transparencia.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/mineduc/figura_12_junji_porcentaje_migrante_region_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/mineduc.R" },
          { id: "mineduc_13", number: "13", src: "assets/figures/mineduc/figura_13_junji_principales_nacionalidades_2025.png", title: "Principales nacionalidades migrantes en JUNJI, 2025", meta: "Ranking de nacionalidades migrantes observadas en la matrícula parvularia del último año disponible.", caption: "Fuente: Elaboración propia con datos JUNJI obtenidos vía Transparencia.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/mineduc/figura_13_junji_principales_nacionalidades_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/mineduc.R" },
          { id: "mineduc_14", number: "14", src: "assets/figures/mineduc/figura_14_junji_distribucion_migrante_nivel_2025.png", title: "Distribución de la matrícula migrante JUNJI por nivel, 2025", meta: "Composición de la matrícula migrante según grandes grupos de nivel parvulario.", caption: "Fuente: Elaboración propia con datos JUNJI obtenidos vía Transparencia.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/mineduc/figura_14_junji_distribucion_migrante_nivel_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/mineduc.R" },
        ]
      }
    ]
  },
  ene: {
    id: "ene",
    label: "ENE",
    title: "Encuesta Nacional de Empleo",
    summary: "Indicadores laborales, de protección social, población, actividad económica y territorio según nacionalidad.",
    href: "fuentes/ene.html",
    groups: [
      {
        id: "panorama-laboral",
        label: "Panorama laboral",
        title: "Panorama laboral",
        description: "Participación, ocupación, formalidad y presencia extranjera dentro del empleo nacional.",
        caption: "Fuente: Elaboración propia con microdatos anuales armonizados de la ENE.",
        figures: [
          { id: "ene_01", number: "1", src: "assets/figures/ene/figura_01_participacion_laboral_2012_2025.png", title: "Participación laboral de la población chilena y extranjera", meta: "Evolución anual de la fuerza de trabajo como porcentaje de la población de 15 años o más.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_01_participacion_laboral_2012_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
          { id: "ene_02", number: "2", src: "assets/figures/ene/figura_02_tasa_ocupacion_2012_2025.png", title: "Tasa de ocupación de la población chilena y extranjera", meta: "Evolución anual de la población ocupada como porcentaje de la población de 15 años o más.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_02_tasa_ocupacion_2012_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
          { id: "ene_03", number: "3", src: "assets/figures/ene/figura_03_ocupacion_formal_informal_2025.png", title: "Formalidad laboral, 2025", meta: "Resultados del indicador formalidad laboral, 2025.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_03_ocupacion_formal_informal_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
          { id: "ene_18", number: "18", src: "assets/figures/ene/figura_18_participacion_extranjera_empleo_nacional_2012_2025.png", title: "Participación extranjera dentro del empleo nacional", meta: "Evolución del peso de las personas extranjeras dentro del empleo nacional.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_18_participacion_extranjera_empleo_nacional_2012_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
        ]
      },
      {
        id: "proteccion-social",
        label: "Protección social",
        title: "Protección social",
        description: "Cobertura de seguridad social y beneficios laborales entre trabajadores dependientes ocupados.",
        caption: "Fuente: Elaboración propia con microdatos anuales armonizados de la ENE.",
        figures: [
          { id: "ene_04", number: "4", src: "assets/figures/ene/figura_04_cotizacion_previsional_2025.png", title: "Cotización previsional, 2025", meta: "Resultados del indicador cotización previsional, 2025.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_04_cotizacion_previsional_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
          { id: "ene_05", number: "5", src: "assets/figures/ene/figura_05_cotizacion_salud_2025.png", title: "Cotización de salud, 2025", meta: "Resultados del indicador cotización de salud, 2025.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_05_cotizacion_salud_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
          { id: "ene_06", number: "6", src: "assets/figures/ene/figura_06_seguro_desempleo_2025.png", title: "Seguro de desempleo, 2025", meta: "Resultados del indicador seguro de desempleo, 2025.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_06_seguro_desempleo_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
          { id: "ene_07", number: "7", src: "assets/figures/ene/figura_07_vacaciones_2025.png", title: "Vacaciones pagadas, 2025", meta: "Resultados del indicador vacaciones pagadas, 2025.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_07_vacaciones_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
          { id: "ene_08", number: "8", src: "assets/figures/ene/figura_08_dias_pagados_enfermedad_2025.png", title: "Días pagados por enfermedad, 2025", meta: "Resultados del indicador días pagados por enfermedad, 2025.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_08_dias_pagados_enfermedad_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
          { id: "ene_09", number: "9", src: "assets/figures/ene/figura_09_permiso_maternidad_paternidad_2025.png", title: "Permiso de maternidad o paternidad, 2025", meta: "Resultados del indicador permiso de maternidad o paternidad, 2025.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_09_permiso_maternidad_paternidad_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
          { id: "ene_10", number: "10", src: "assets/figures/ene/figura_10_guarderia_2025.png", title: "Guardería infantil, 2025", meta: "Resultados del indicador guardería infantil, 2025.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_10_guarderia_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
        ]
      },
      {
        id: "poblacion",
        label: "Población",
        title: "Población",
        description: "Evolución, tamaño y estructura etaria de la población según nacionalidad.",
        caption: "Fuente: Elaboración propia con microdatos anuales armonizados de la ENE.",
        figures: [
          { id: "ene_11", number: "11", src: "assets/figures/ene/figura_11_share_poblacion_extranjera_2012_2025.png", title: "Participación extranjera en la población total", meta: "Resultados del indicador participación extranjera en la población total.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_11_share_poblacion_extranjera_2012_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
          { id: "ene_12", number: "12", src: "assets/figures/ene/figura_12_stock_poblacion_2012_2025.png", title: "Población estimada por nacionalidad", meta: "Resultados del indicador población estimada por nacionalidad.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_12_stock_poblacion_2012_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
          { id: "ene_13", number: "13", src: "assets/figures/ene/figura_13_estructura_etaria_2012_2025.png", title: "Estructura etaria por nacionalidad, 2012 y 2025", meta: "Distribución de la población de 15 años o más en cuatro grupos etarios, incluido el grupo de 65 años o más.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_13_estructura_etaria_2012_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
        ]
      },
      {
        id: "actividad-economica",
        label: "Actividad económica",
        title: "Actividad económica",
        description: "Distribución del empleo extranjero y participación extranjera dentro de las actividades CAENES.",
        caption: "Fuente: Elaboración propia con microdatos anuales armonizados de la ENE.",
        figures: [
          { id: "ene_14", number: "14", src: "assets/figures/ene/figura_14_distribucion_empleo_extranjero_actividad_2025.png", title: "Distribución del empleo extranjero por actividad económica", meta: "Ocho actividades que concentran la mayor proporción del empleo extranjero clasificado.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_14_distribucion_empleo_extranjero_actividad_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
          { id: "ene_15", number: "15", src: "assets/figures/ene/figura_15_participacion_extranjera_actividad_2025.png", title: "Participación extranjera dentro de cada actividad económica", meta: "Ocho actividades publicables con mayor participación extranjera dentro de su empleo.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_15_participacion_extranjera_actividad_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
        ]
      },
      {
        id: "territorio",
        label: "Indicadores territoriales",
        title: "Indicadores territoriales",
        description: "Presencia extranjera en la población y el empleo, y distribución regional del empleo extranjero.",
        caption: "Fuente: Elaboración propia con microdatos anuales armonizados de la ENE.",
        figures: [
          { id: "ene_16", number: "16", src: "assets/figures/ene/figura_16_share_poblacion_extranjera_region_2025.png", title: "Participación extranjera en la población regional, 2025", meta: "Resultados del indicador participación extranjera en la población regional, 2025.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_16_share_poblacion_extranjera_region_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
          { id: "ene_17", number: "17", src: "assets/figures/ene/figura_17_cambio_region_2012_2025.png", title: "Cambio regional de la participación extranjera, 2012-2025", meta: "Resultados del indicador cambio regional de la participación extranjera, 2012-2025.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_17_cambio_region_2012_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
          { id: "ene_19", number: "19", src: "assets/figures/ene/figura_19_participacion_extranjera_empleo_regional_2025.png", title: "Participación extranjera dentro del empleo regional, 2025", meta: "Porcentaje del empleo regional correspondiente a personas de nacionalidad extranjera.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_19_participacion_extranjera_empleo_regional_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
          { id: "ene_20", number: "20", src: "assets/figures/ene/figura_20_distribucion_regional_empleo_extranjero_2025.png", title: "Distribución regional del empleo extranjero, 2025", meta: "Distribución de las personas ocupadas extranjeras entre las regiones del país.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_20_distribucion_regional_empleo_extranjero_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
        ]
      },
      {
        id: "evolucion-reciente",
        label: "Evolución reciente",
        title: "Evolución reciente",
        description: "Trayectorias 2018-2025 de formalidad, cotizaciones y beneficios laborales comparables.",
        caption: "Fuente: Elaboración propia con microdatos anuales armonizados de la ENE.",
        figures: [
          { id: "ene_21", number: "21", src: "assets/figures/ene/figura_21_ocupacion_formal_2018_2025.png", title: "Formalidad laboral, 2018-2025", meta: "Resultados del indicador formalidad laboral, 2018-2025.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_21_ocupacion_formal_2018_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
          { id: "ene_22", number: "22", src: "assets/figures/ene/figura_22_cotizacion_previsional_2018_2025.png", title: "Cotización previsional, 2018-2025", meta: "Resultados del indicador cotización previsional, 2018-2025.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_22_cotizacion_previsional_2018_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
          { id: "ene_23", number: "23", src: "assets/figures/ene/figura_23_cotizacion_salud_2018_2025.png", title: "Cotización de salud, 2018-2025", meta: "Resultados del indicador cotización de salud, 2018-2025.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_23_cotizacion_salud_2018_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
          { id: "ene_24", number: "24", src: "assets/figures/ene/figura_24_seguro_desempleo_2018_2025.png", title: "Seguro de desempleo, 2018-2025", meta: "Resultados del indicador seguro de desempleo, 2018-2025.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_24_seguro_desempleo_2018_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
          { id: "ene_25", number: "25", src: "assets/figures/ene/figura_25_vacaciones_2018_2025.png", title: "Vacaciones pagadas, 2018-2025", meta: "Resultados del indicador vacaciones pagadas, 2018-2025.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_25_vacaciones_2018_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
          { id: "ene_26", number: "26", src: "assets/figures/ene/figura_26_dias_pagados_enfermedad_2018_2025.png", title: "Días pagados por enfermedad, 2018-2025", meta: "Resultados del indicador días pagados por enfermedad, 2018-2025.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_26_dias_pagados_enfermedad_2018_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
          { id: "ene_27", number: "27", src: "assets/figures/ene/figura_27_permiso_maternidad_paternidad_2018_2025.png", title: "Permiso de maternidad o paternidad, 2018-2025", meta: "Resultados del indicador permiso de maternidad o paternidad, 2018-2025.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_27_permiso_maternidad_paternidad_2018_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
          { id: "ene_28", number: "28", src: "assets/figures/ene/figura_28_guarderia_2018_2025.png", title: "Guardería infantil, 2018-2025", meta: "Resultados del indicador guardería infantil, 2018-2025.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_28_guarderia_2018_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
        ]
      },
      {
        id: "brechas-cambios",
        label: "Brechas y cambios",
        title: "Brechas y cambios",
        description: "Diferencias de cobertura entre nacionalidades y cambios descriptivos entre 2018 y 2025.",
        caption: "Fuente: Elaboración propia con microdatos anuales armonizados de la ENE.",
        figures: [
          { id: "ene_29", number: "29", src: "assets/figures/ene/figura_29_brechas_proteccion_social_2025.png", title: "Brechas de protección social, 2025", meta: "Diferencia en puntos porcentuales entre cobertura chilena y extranjera.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_29_brechas_proteccion_social_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
          { id: "ene_30", number: "30", src: "assets/figures/ene/figura_30_brechas_comparadas_2018_2025.png", title: "Brechas de protección social, 2018 y 2025", meta: "Evolución de las brechas con signo entre 2018 y 2025.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/ene/figura_30_brechas_comparadas_2018_2025.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/ene.R" },
        ]
      }
    ]
  },
  epf: {
    id: "epf",
    label: "EPF",
    title: "Encuesta de Presupuestos Familiares",
    summary: "Estructura del gasto y condiciones habitacionales de los hogares según tipo de jefatura.",
    href: "fuentes/epf.html",
    groups: [
      {
        id: "estructura-general",
        label: "Estructura general del gasto",
        title: "Estructura general del gasto",
        description: "Primero, la composición del presupuesto y el peso del gasto total sobre el ingreso disponible de los hogares.",
        caption: "Fuente: Elaboración propia con datos de la IX EPF.",
        figures: [
          { id: "epf_01", number: "1", src: "assets/figures/epf/figura_01_composicion_gasto_categoria_2022.png", title: "Composición del gasto por gran categoría", meta: "Composición del gasto de los hogares según tipo de jefatura.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/epf/figura_01_composicion_gasto_categoria_2022.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/epf.R" },
          { id: "epf_02", number: "2", src: "assets/figures/epf/figura_02_ratio_gasto_ingreso_2022.png", title: "Gasto total como proporción del ingreso disponible", meta: "Presión presupuestaria media por tipo de jefatura.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/epf/figura_02_ratio_gasto_ingreso_2022.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/epf.R" },
        ]
      },
      {
        id: "brechas-consumo",
        label: "Brechas de consumo",
        title: "Brechas de consumo",
        description: "Luego, las principales diferencias en la composición del gasto entre hogares con jefatura migrante y chilena.",
        caption: "Fuente: Elaboración propia con datos de la IX EPF.",
        figures: [
          { id: "epf_03", number: "3", src: "assets/figures/epf/figura_03_brecha_gasto_categoria_2022.png", title: "Brecha de gasto por categoría", meta: "Diferencia en el peso presupuestario de cada categoría entre jefaturas migrantes y chilenas.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/epf/figura_03_brecha_gasto_categoria_2022.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/epf.R" },
          { id: "epf_04", number: "4", src: "assets/figures/epf/figura_04_peso_alimentacion_2022.png", title: "Peso del gasto en alimentación", meta: "Participación del gasto en alimentos y bebidas no alcohólicas.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/epf/figura_04_peso_alimentacion_2022.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/epf.R" },
          { id: "epf_05", number: "5", src: "assets/figures/epf/figura_05_peso_transporte_2022.png", title: "Peso del gasto en transporte", meta: "Participación del gasto en transporte dentro del presupuesto.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/epf/figura_05_peso_transporte_2022.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/epf.R" },
        ]
      },
      {
        id: "presion-presupuestaria",
        label: "Presión presupuestaria",
        title: "Presión presupuestaria",
        description: "Después, la proporción de hogares cuyo gasto supera su ingreso disponible como síntesis de presión económica.",
        caption: "Fuente: Elaboración propia con datos de la IX EPF.",
        figures: [
          { id: "epf_06", number: "6", src: "assets/figures/epf/figura_06_hogares_sobregasto_2022.png", title: "Hogares con gasto mayor que ingreso disponible", meta: "Proporción de hogares cuyo gasto supera el ingreso disponible.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/epf/figura_06_hogares_sobregasto_2022.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/epf.R" },
        ]
      },
      {
        id: "vivienda",
        label: "Vivienda",
        title: "Vivienda",
        description: "Luego, una lectura específica del gasto habitacional, la tenencia de la vivienda y la carga por modalidad de tenencia.",
        caption: "Fuente: Elaboración propia con datos de la IX EPF.",
        figures: [
          { id: "epf_07", number: "7", src: "assets/figures/epf/figura_07_peso_vivienda_2022.png", title: "Peso del gasto en vivienda", meta: "Proporción del presupuesto destinada a vivienda.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/epf/figura_07_peso_vivienda_2022.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/epf.R" },
          { id: "epf_08", number: "8", src: "assets/figures/epf/figura_08_tenencia_vivienda_2022.png", title: "Tenencia de la vivienda por tipo de jefatura", meta: "Distribución de los hogares según modalidad de tenencia de la vivienda principal.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/epf/figura_08_tenencia_vivienda_2022.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/epf.R" },
          { id: "epf_09", number: "9", src: "assets/figures/epf/figura_09_carga_vivienda_tenencia_2022.png", title: "Carga del gasto en vivienda según tenencia", meta: "Peso del gasto habitacional por jefatura y modalidad de tenencia.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/epf/figura_09_carga_vivienda_tenencia_2022.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/epf.R" },
        ]
      },
      {
        id: "detalle-gasto",
        label: "Detalle del gasto",
        title: "Detalle del gasto",
        description: "La sección cierra con subcategorías específicas del gasto migrante y una comparación agregada entre la VIII y la IX EPF.",
        figures: [
          { id: "epf_10", number: "10", src: "assets/figures/epf/figura_10_top_subcategorias_migrantes_2022.png", title: "Principales subcategorías de gasto en hogares con jefatura migrante", meta: "Subcategorías con mayor peso dentro del presupuesto migrante.", caption: "Fuente: Elaboración propia con datos de la IX EPF.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/epf/figura_10_top_subcategorias_migrantes_2022.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/epf.R" },
          { id: "epf_11", number: "11", src: "assets/figures/epf/figura_11_composicion_total_hogares_2017_2022.png", title: "Composición total del gasto de hogares, 2017 y 2022", meta: "Comparación agregada entre VIII EPF e IX EPF.", caption: "Fuente: Elaboración propia con datos de la VIII y la IX EPF.", download: true, table: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/tables/epf/figura_11_composicion_total_hogares_2017_2022.csv", code: "https://github.com/NucleoMIGRA/plataformaMIGRA/blob/main/code/epf.R" },
        ]
      }
    ]
  }
};
