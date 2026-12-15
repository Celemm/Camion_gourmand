import CartePlat from "./CartePlat.jsx";

function SectionMenu({ titre, plats, compteur, ajouterPlat, retirerPlat }) {
  return (
    <section>
      <h2>{titre} ({plats.length})</h2>
      <div className="grille">
        {plats.map((p) => (
          <CartePlat key={p.id} plat={p}             compteur={compteur}
            ajouterPlat={ajouterPlat}
            retirerPlat={retirerPlat} />
        ))}
      </div>
    </section>
  );
}

export default SectionMenu;