import { menu, NOM, SLOGAN } from "./data/menu.js";
import { CATEGORIES } from "./utils/menu.js";
import Entete from "./components/Entete.jsx";
import SectionMenu from "./components/SectionMenu.jsx";
import { useState } from "react";

function App() {
  const [filtreVegetarien, setFiltreVegetarien] = useState(false);
  const [filtreEpuise, setFiltreEpuise] = useState(false);
  const [recherche, setRecherche] = useState("");

  const rechercheNormalisee = recherche.trim().toLocaleLowerCase();
  const sections = CATEGORIES.map(({ id, titre }) => ({
    id,
    titre,
    plats: menu.filter(
      (plat) =>
        plat.categorie === id &&
        (!filtreVegetarien || plat.vegetarien) &&
        (!filtreEpuise || plat.epuise) &&
        (!rechercheNormalisee ||
          plat.nom.toLocaleLowerCase().includes(rechercheNormalisee) ||
          plat.description.toLocaleLowerCase().includes(rechercheNormalisee)),
    ),
  })).filter((section) => section.plats.length > 0);


  const [compteur, setCompteur] = useState({});

 
  const ajouterPlat = (id) => {
    setCompteur((ancien) => ({
      ...ancien,
      [id]: (ancien[id] || 0) + 1,
    }));
  };

  
  const retirerPlat = (id) => {
    setCompteur((ancien) => ({
      ...ancien,
      [id]: Math.max(0, (ancien[id] || 0) - 1),
    }));
  };

  const commande = menu.filter((plat) => (compteur[plat.id] || 0) > 0);

  const total = commande.reduce(
    (somme, plat) => somme + plat.prix * compteur[plat.id],
    0
  );


  
  return (
    <main>
      <Entete nom={NOM} slogan={SLOGAN} />

      <div className="filtres">
        <button
          type="button"
          className={filtreVegetarien ? "actif" : ""}
          onClick={() => setFiltreVegetarien((actif) => !actif)}
        >
          {filtreVegetarien ? "Voir tout le menu" : "Végétarien uniquement"}
        </button>

        <button
          type="button"
          className={filtreEpuise ? "actif" : ""}
          onClick={() => setFiltreEpuise((actif) => !actif)}
        >
          {filtreEpuise ? "Voir tout le menu" : "Épuisés uniquement"}
        </button>
      </div>

      {CATEGORIES.map(({ id, titre }) => (
        <SectionMenu
          key={id}
          titre={titre}
          plats={menu.filter(
            (plat) =>
              plat.categorie === id &&
              (!filtreVegetarien || plat.vegetarien) &&
              (!filtreEpuise || plat.epuise)
          )}
          compteur={compteur}
          ajouterPlat={ajouterPlat}
          retirerPlat={retirerPlat}
        />
      ))}

      <h2>Récapitulatif de la commande</h2>

      {commande.length === 0 ? (
        <p>Votre commande est vide.</p>
      ) : (
        commande.map((plat) => (
          <p key={plat.id}>
            {plat.nom} x {compteur[plat.id]} :{" "}
            {(plat.prix * compteur[plat.id]).toFixed(2)} €
          </p>
        ))
      )}

      <h3>Total : {total.toFixed(2)} €</h3>
    </main>
  );
}

export default App;
