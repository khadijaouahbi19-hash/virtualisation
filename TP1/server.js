
const http = require('http');

const server = http.createServer((req, res) => {

    if (req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });

        res.end(`
            <!DOCTYPE html>
            <html lang="fr">
            <head>
                <meta charset="UTF-8">
                <title>Formulaire d'inscription</title>
                <style>
                    body {
                        font-family: Arial;
                        background: #f0f2f5;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        height: 100vh;
                    }

                    form {
                        background: white;
                        padding: 30px;
                        border-radius: 10px;
                        width: 320px;
                        box-shadow: 0 0 10px #ccc;
                    }

                    input {
                        width: 100%;
                        padding: 10px;
                        margin: 10px 0;
                        box-sizing: border-box;
                    }

                    button {
                        width: 100%;
                        padding: 12px;
                        background: #2563eb;
                        color: white;
                        border: none;
                        cursor: pointer;
                    }
                </style>
            </head>
            <body>
                <form action="/inscription" method="POST">
                    <h2>Inscription</h2>

                    <label>Nom complet :</label>
                    <input type="text" name="nom" required>

                    <label>Email :</label>
                    <input type="email" name="email" required>

                    <label>Mot de passe :</label>
                    <input type="password" name="password" required>

                    <button type="submit">S'inscrire</button>
                </form>
            </body>
            </html>
        `);
    }

    else if (req.method === 'POST' && req.url === '/inscription') {
        let data = '';

        req.on('data', chunk => {
            data += chunk;
        });

        req.on('end', () => {
            const params = new URLSearchParams(data);

            const nom = params.get('nom');
            const email = params.get('email');

            res.writeHead(200, {
                'Content-Type': 'text/html; charset=utf-8'
            });

            res.end(`
                <h1>Inscription réussie !</h1>
                <p>Bienvenue ${nom} !</p>
                <p>Email : ${email}</p>
                <a href="/">Retour au formulaire</a>
            `);
        });
    }

    else {
        res.writeHead(404);
        res.end('Page non trouvée');
    }

});

server.listen(3000, '0.0.0.0', () => {
    console.log('Serveur démarré sur le port 3000');
});
