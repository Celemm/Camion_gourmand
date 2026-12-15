Q1 : App 
        -> Entete
        -> SectionMenu
                ->CartePlat
Q2: Le map crée 4 SectionMenu, chacune recevant dans plats la liste des plats correspondant à sa catégorie : 3 entrées, 4 plats, 3 desserts et 2 boissons.

Q3 : la classe de l'article est décidé par son statut : Si le plat est épuisé ou non [Syntaxe utilisée : ternaire : condition ? resultat 1 , resultat 2]
L'affichage de chacun des badges est décidé par le fait que le plat soit végétarien ou non  et également s'il est épuisé ou pas [Syntaxe utilisée : Réponse conditionnée : si, sinon avec opérateur &&]

Q4 : key aide React à reconnaître chaque élément d’une liste. Le résultant retourné en 
enlevant une key est le suivant : Each child in a list should have a unique "key" prop.

Q5 : Afin d'afficher convenablement le treizieme plat , foudra modifier le fichier data/menu.js juste pour ajouter le plat. Les desserts étant deja connu comme catégorie de plat, pas besoin de l'ajouter dans utils/menu.js ni aucun autre fichier car ils sont gérés dynamiquement.

Q6 : l'état doit etre placé dans Carteplat car chaque plat doit avoir sa quantité propre. 