import { formaterPrix } from "../utils/menu.js";
import { useState } from "react";

function CartePlat({ plat, compteur, ajouterPlat, retirerPlat }) {
  const { nom, description, prix, vegetarien, epuise, id } = plat;

  return (
    <article className={epuise ? "carte epuise" : "carte"}>

      <div>
        {vegetarien && <span className="badge badge-vege">Végétarien</span>}
        {epuise && <span className="badge badge-epuise">Épuisé</span>}
      </div>

      <h3>{nom}</h3>
      <p className="description">{description}</p>
      <p className="prix">{formaterPrix(prix)}</p>

      <button
        onClick={() => retirerPlat(id)}
        disabled={(compteur[id] || 0) === 0}
      >
        -
      </button>

      {compteur[id] || 0}

      <button onClick={() => ajouterPlat(id)} disabled={epuise}>
        +
      </button>
    </article>
  );
}

export default CartePlat;
