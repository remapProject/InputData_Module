# Input Data Module - Versión 1.0.9

Este proyecto está dividido en dos módulos principales: **Front-end** y **Back-end**, ambos configurados para el desarrollo y despliegue.

## Tecnologías Principales

- **Front-end:** Vite + Vue.js 3
- **Back-end:** Node.js + TypeScript

Ambos módulos utilizan variables de entorno configuradas para desarrollo y producción.

---

## Librerías Utilizadas

### Front-end

- **Core:**
  - `vue`: ^3.4.21
  - `vue-router`: ^4.3.0
  - `pinia`: ^2.2.4
  
- **Estilo y Diseño:**
  - `@mdi/font`: ^7.4.47
  - `vuetify`: ^3.6.4
  - `vite-plugin-vuetify`: ^2.0.3

- **Gráficas y Visualizaciones:**
  - `apexcharts`: ^4.3.0
  - `vue3-apexcharts`: ^1.5.3

- **Validación:**
  - `vee-validate`: ^4.12.8

- **PDF y Archivos:**
  - `jspdf`: ^2.5.1
  - `pdf-lib`: ^1.17.1

- **Notificaciones:**
  - `vue-toastification`: ^2.0.0-rc.5

- **HTTP y Utilidades:**
  - `axios`: ^1.7.9

- **Testing:**
  - `@vue/test-utils`: ^2.4.5
  - `cypress`: ^13.7.2
  - `vitest`: ^1.4.0

- **Tours y Guías:**
  - `vue-shepherd`: ^4.1.0

### Back-end

- **Core:**
  - `express`: ^4.19.2

- **Bases de Datos:**
  - `mongoose`: ^8.9.4

- **Gestíon de Archivos:**
  - `multer`: ^1.4.5-lts.1

- **PDF y Presentaciones:**
  - `canvas`: ^2.11.2
  - `pptxgenjs`: ^3.12.0

- **Excel y Compresión:**
  - `exceljs`: ^4.4.0
  - `jszip`: ^3.10.1

- **Seguridad:**
  - `jsonwebtoken`: ^9.0.2

- **Correo Electrónico:**
  - `nodemailer`: ^6.9.16
  - `@aws-sdk/client-ses`: ^3.734.0

- **Programación de Tareas:**
  - `node-cron`: ^3.0.3

- **Utilidades:**
  - `dotenv`: ^16.4.5
  - `cors`: ^2.8.5

---

## Configuración y Ejecución

### Front-end

#### Configuración del Proyecto

```sh
npm install
```

#### Ejecución en Desarrollo

**Windows:**

```sh
npm run start:dev
```

**Mac:**

```sh
npm run start:dev-mac
```

#### Compilación para Producción

```sh
npm run build
```

#### Testing

- **Unit Testing:**

```sh
npm run test:unit
```

- **End-to-End Testing:**

```sh
npm run test:e2e
```

#### Previsualización de Producción

```sh
npm run preview
```

---

### Back-end

#### Configuración del Proyecto

```sh
cd ./backend/
npm install
```

#### Ejecución en Desarrollo

```sh
npm run dev
```

#### Compilación para Producción

```sh
npm run build
```

#### Inicio en Producción

```sh
npm start
```

#### Conexión a la Base de Datos

El back-end se conecta a una base de datos MongoDB utilizando la librería `mongoose`. Asegúrate de configurar correctamente las variables de entorno para establecer la conexión.

---

## Variables de Entorno

- En el back-end, existe un archivo `backend/.env.example` que contiene un ejemplo de las variables de entorno necesarias para configurar el proyecto. Copia este archivo a `.env` y rellena los valores adecuados.

---

## Notas Adicionales

- Configura tus variables de entorno en los archivos correspondientes:
  - Front-end: `src/config/.env.development` y `src/config/.env.production`.
  - Back-end: `.env` en la carpeta `backend`.

- Asegúrate de utilizar Node.js v18.20.3 para evitar problemas de compatibilidad.

---

Para cualquier duda o problema, consulta la documentación de las librerías utilizadas o contacta al equipo de desarrollo.

