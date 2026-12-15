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

  return (
    <main>
      <Entete nom={NOM} slogan={SLOGAN} />
      <div className="recherche">
        <input
          type="search"
          placeholder="Rechercher un plat"
          value={recherche}
          onChange={(event) => setRecherche(event.target.value)}
        />
      </div>
      <div className="filtres">
        <button
          type="button"
          className={filtreVegetarien ? "actif" : ""}
          aria-pressed={filtreVegetarien}
          onClick={() => setFiltreVegetarien((actif) => !actif)}
        >
          {filtreVegetarien ? "Voir tout le menu" : "Végétarien uniquement"}
        </button>
        <button
          type="button"
          className={filtreEpuise ? "actif" : ""}
          aria-pressed={filtreEpuise}
          onClick={() => setFiltreEpuise((actif) => !actif)}
        >
          {filtreEpuise ? "Voir tout le menu" : "Épuisés uniquement"}
        </button>
      </div>
      {sections.length === 0 && (
        <p className="aucun-resultat">Aucun plat ne correspond à votre recherche.</p>
      )}
      {sections.map(({ id, titre, plats }) => (
        <SectionMenu
          key={id}
          titre={titre}
          plats={plats}
        />
      ))}
    </main>
  );
}

export default App;
