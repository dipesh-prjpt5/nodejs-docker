# node image
FROM node:18

# app directory inside containers
WORKDIR /app

# copy package.json
COPY package*.json .

# install dependecies
RUN npm install

# copy other files 
COPY . .

# env
ENV PORT=8080

#port
EXPOSE 8080

# start server
CMD [ "npm", "start" ]