import Link from "next/link";
import PropTypes from "prop-types";

export default function LivreCard({ livre }) {
  return (
    <div className="col">
      <div className="card h-100 shadow-sm">
        <div className="card-body">
          <span className="badge text-bg-secondary mb-2">{livre.categorie}</span>
          <h5 className="card-title">{livre.titre}</h5>
          <h6 className="card-subtitle text-body-secondary">{livre.auteur} ({livre.annee})</h6>
        </div>
        <div className="card-footer d-flex justify-content-between align-items-center">
          {livre.disponible ? (
            <span className="badge text-bg-success">Disponible</span>
          ) : (
            <span className="badge text-bg-danger">Emprunté</span>
          )}
          <Link href={`/livres/${livre.id}`} className="btn btn-sm btn-primary">Détails</Link>
        </div>
      </div>
    </div>
  );
}

LivreCard.propTypes = {
  livre: PropTypes.shape({
    id: PropTypes.number.isRequired,
    titre: PropTypes.string.isRequired,
    auteur: PropTypes.string.isRequired,
    annee: PropTypes.number.isRequired,
    categorie: PropTypes.string.isRequired,
    note: PropTypes.number.isRequired,
    disponible: PropTypes.bool.isRequired,
    resume: PropTypes.string.isRequired,
  }).isRequired,
};