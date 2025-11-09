FROM node:18.20.3-alpine

# Establece el directorio de trabajo
WORKDIR /app

# Copia los archivos necesarios
COPY package*.json ./
COPY . .

# Instala las dependencias
RUN npm install

# Compila el código TypeScript
RUN npm run build

# Comando para iniciar la aplicación
CMD ["npm", "start"]
