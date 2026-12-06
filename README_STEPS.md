# Etapes a faire (intervention utilisateur)

1. Installer deps : npm install
2. Lancer tests : npm test
3. Lancer stack : docker compose up -d --build
4. phpMyAdmin : http://localhost:8080, Metabase : http://localhost:3000
5. Backup manuel : bash backup.sh
6. GitHub Actions : pusher le repo sur GitHub, l'action ci.yml lance les tests automatiquement a chaque push. Verifier dans l'onglet Actions.
7. Pour la soutenance : expliquer architecture, securite, tests.