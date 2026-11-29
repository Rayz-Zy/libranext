Questions :

1) Il sert a créer des endpoint d'API REST coté serveur pour traiter des requetes HTTP et de renvoyer du JSON

2) Next.js n'a pas d'origine de domaine implicite, on utilise un URL absolu pour eviter d'autres redirections

3) loading.js affiche le spinner, c'est error.js qui doit être obligatoirement un composant client car il gère les interactions utilisateur et des erreurs React

4) Car il gère l'état et les interactions des filtres, les autres peuvent être exécuter coté serveur ce qui donne une meilleur fluidité lors de la navigation

5) Il faudrait creer une API externe ou une base de donnée et de modifier les appels pour pointer vers celle-ci
