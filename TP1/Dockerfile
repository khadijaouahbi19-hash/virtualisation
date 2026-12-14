
# Image de base Node.js
FROM node:20-alpine

# Créer le dossier de travail
WORKDIR /app

# Copier le fichier serveur
COPY server.js .

# Exposer le port 3000
EXPOSE 3000

# Lancer le serveur
CMD ["node", "server.js"]
