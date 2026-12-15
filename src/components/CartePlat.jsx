import { formaterPrix } from "../utils/menu.js";
import { useState } from "react";

function CartePlat({ plat }) {
  const { nom, description, prix, vegetarien, epuise,qte } = plat;

  const [compteur, setCompteur] = useState(0);

  return (
    <article className={epuise ? "carte epuise" : "carte"}>

      <div>
        {vegetarien && <span className="badge badge-vege">Végétarien</span>}
        {epuise && <span className="badge badge-epuise">Épuisé</span>}
      </div>
      <h3>{nom}</h3>
      <p className="description">{description}</p>
      <p className="prix">{formaterPrix(prix)}</p>

        <button onClick={() => setCompteur(compteur == 0 ? compteur : compteur - 1 ) (epuise? compteur : compteur - 1)}> - </button>

         {compteur}
      
        <button onClick={() => setCompteur(epuise? compteur : compteur+1)}> + </button>
        

    </article>
  );
}

export default CartePlat;
