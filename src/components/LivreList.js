"use client";

import { useState } from "react";
import LivreCard from "@/components/LivreCard";

export default function LivreList({ livres }) {
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("Toutes");
  const [dispoSeulement, setDispoSeulement] = useState(false);
  const [tri, setTri] = useState("titre");

  const categories = ["Toutes", ...new Set(livres.map((l) => l.categorie))];

  const livresAffiches = livres.filter((livre) => {
    const correspondRecherche =
      livre.titre.toLowerCase().includes(recherche.toLowerCase()) ||
      livre.auteur.toLowerCase().includes(recherche.toLowerCase());
    const correspondCategorie = categorie === "Toutes" || livre.categorie === categorie;
    const correspondDispo = !dispoSeulement || livre.disponible;

    return correspondRecherche && correspondCategorie && correspondDispo;
  });

  const livresTries = [...livresAffiches].sort((a, b) => {
  if (tri === "titre") return a.titre.localeCompare(b.titre);
  if (tri === "annee") return b.annee - a.annee;
  if (tri === "note") return b.note - a.note; 
  return 0;
});

  return (
    <>
      <div className="row g-3 mb-4">
        <div className="col-md-6">
          <input type="search" className="form-control" placeholder="Rechercher par titre ou auteur..." value={recherche} onChange={(e) => setRecherche(e.target.value)}/>
        </div>
        <div className="col-md-4">
          <select className="form-select" value={categorie} onChange={(e) => setCategorie(e.target.value)}>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div className="col-md-2 d-flex align-items-center">
          <div className="form-check">
            <input type="checkbox" className="form-check-input" id="dispoCheck" checked={dispoSeulement} onChange={(e) => setDispoSeulement(e.target.checked)}/>
            <label className="form-check-label" htmlFor="dispoCheck">Disponibles</label>
          </div>
        </div>
      </div>

      <p className="text-body-secondary mb-3">{livresAffiches.length} livre(s)</p>

      {livresAffiches.length === 0 ? (
        <div className="alert alert-info">Aucun livre ne correspond à vos critères</div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
          {livresAffiches.map((livre) => (
            <LivreCard key={livre.id} livre={livre} />
          ))}
        </div>
      )}
    </>
  );
}