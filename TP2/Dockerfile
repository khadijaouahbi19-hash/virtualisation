
# Image de base Node.js
FROM node:20-alpine

# Dossier de travail
WORKDIR /app

# Copier le fichier JavaScript
COPY server.js .

# Exposer le port 4000
EXPOSE 4000

# Démarrer le serveur
CMD ["node", "server.js"]
