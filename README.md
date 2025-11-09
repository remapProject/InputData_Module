# Input Data Module - Version 2.1.9

This project is implemented for the Input Data Module Tools of the ReMAP Project.
It is developed by [Luz Marina Pulido Santiago](https://github.com/lm106). 


## Stack Technologies

- **Front-end:** Vite + Vue.js 3
- **Back-end:** Node.js (Express.js) + TypeScript

### Front-end

- **Core:**
  - `vue`: ^3.4.21
  - `vue-router`: ^4.3.0
  - `pinia`: ^2.2.4
  
- **Style and Design:**
  - `@mdi/font`: ^7.4.47
  - `vuetify`: ^3.6.4
  - `vite-plugin-vuetify`: ^2.0.3

- **Charts and Visualizations:**
  - `apexcharts`: ^4.3.0
  - `vue3-apexcharts`: ^1.5.3

- **Validation:**
  - `vee-validate`: ^4.12.8

- **PDF and Files:**
  - `jspdf`: ^2.5.1
  - `pdf-lib`: ^1.17.1

- **Notifications:**
  - `vue-toastification`: ^2.0.0-rc.5

- **HTTP and Utilities:**
  - `axios`: ^1.7.9

- **Testing:**
  - `@vue/test-utils`: ^2.4.5
  - `cypress`: ^13.7.2
  - `vitest`: ^1.4.0

- **Tours and Guides:**
  - `vue-shepherd`: ^4.1.0

### Back-end

- **Core:**
  - `express`: ^4.19.2

- **Databases:**
  - `mongoose`: ^8.9.4

- **File Management:**
  - `multer`: ^1.4.5-lts.1

- **PDF and Presentations:**
  - `canvas`: ^2.11.2
  - `pptxgenjs`: ^3.12.0

- **Excel and Compression:**
  - `exceljs`: ^4.4.0
  - `jszip`: ^3.10.1

- **Security:**
  - `jsonwebtoken`: ^9.0.2

- **Email:**
  - `nodemailer`: ^6.9.16
  - `@aws-sdk/client-ses`: ^3.734.0

- **Task Scheduling:**
  - `node-cron`: ^3.0.3

- **Utilities:**
  - `dotenv`: ^16.4.5
  - `cors`: ^2.8.5

---

## Setup and Execution

### Front-end

#### Project Setup

```sh
npm install
```

#### Development Execution

**Windows:**

```sh
npm run start:dev
```

**Mac:**

```sh
npm run start:dev-mac
```

#### Production Build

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

#### Production Preview

```sh
npm run preview
```

---

### Back-end

#### Project Setup

```sh
cd ./backend/
npm install
```

#### Development Execution

```sh
npm run dev
```

#### Production Build

```sh
npm run build
```

#### Production Start

```sh
npm start
```

#### Database Connection

The backend connects to a MongoDB database using the `mongoose` library. Make sure to properly configure the environment variables to establish the connection.

---

## Environment Variables

- In the backend, there is a `backend/.env.example` file that contains an example of the environment variables needed to configure the project. Copy this file to `.env` and fill in the appropriate values.

---

## Additional Notes

- Configure your environment variables in the corresponding files:
  - Front-end: `src/config/.env.development` and `src/config/.env.production`.
  - Back-end: `.env` in the `backend` folder.

- Make sure to use Node.js v18.20.3 to avoid compatibility issues.

---

For any questions or issues, please consult the documentation of the libraries used or contact the development team.

