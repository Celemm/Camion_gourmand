import { menu, NOM, SLOGAN } from "./data/menu.js";
import { CATEGORIES } from "./utils/menu.js";
import Entete from "./components/Entete.jsx";
import SectionMenu from "./components/SectionMenu.jsx";
import { useState } from "react";

function App() {
  const [filtreVegetarien, setFiltreVegetarien] = useState(false);
  const [filtreEpuise, setFiltreEpuise] = useState(false);


  
  return (
    <main>
      <Entete nom={NOM} slogan={SLOGAN} />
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
      {CATEGORIES.map(({ id, titre }) => (
        <SectionMenu
          key={id}
          titre={titre}
          plats={menu.filter(
            (plat) =>
              plat.categorie === id &&
               (!filtreVegetarien || plat.vegetarien) &&
               (!filtreEpuise || plat.epuise),
          )}
        />
      ))}
    </main>
  );
}

export default App;
