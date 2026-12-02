import Link from "next/link";
import { notFound } from "next/navigation";
import { getLivre } from "@/lib/api";
import BoutonEmprunt from "@/components/BoutonEmprunt";

export const instant = false;

export async function generateMetadata({ params }) {
  const { id } = await params;
  const livre = await getLivre(id);

  if (!livre) {
    return { title: "Livre introuvable - LibraNext" };
  }

  return {
    title: `${livre.titre} - LibraNext`,
  };
}

export default async function LivrePage({ params }) {
  const { id } = await params;
  const livre = await getLivre(id);

  if (!livre) {
    notFound();
  }

  return (
    <main className="container py-4">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link href="/">Accueil</Link>
          </li>
          <li className="breadcrumb-item">
            <Link href="/livres">Catalogue</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            {livre.titre}
          </li>
        </ol>
      </nav>

      <div className="card shadow-sm">
        <div className="card-body">
          <h1 className="card-title h2">{livre.titre}</h1>
          <h2 className="card-subtitle h5 text-body-secondary mb-3">{livre.auteur}</h2>
          <p className="card-text">{livre.resume}</p>

          <ul className="list-group list-group-flush mt-4">
            <li className="list-group-item">
              <strong>Année de publication :</strong> {livre.annee}
            </li>
            <li className="list-group-item">
              <strong>Catégorie :</strong> {livre.categorie}
            </li>
            <li className="list-group-item">
              <strong>Note :</strong> {livre.note} / 5
            </li>
            <li className="list-group-item">
              <strong>Statut :</strong>{" "}
              {livre.disponible ? (
                <span className="badge text-bg-success">Disponible</span>
              ) : (
                <span className="badge text-bg-danger">Emprunté</span>
              )}
            </li>
          </ul>
          <BoutonEmprunt livreId={livre.id} disponible={livre.disponible} />
        </div>
      </div>
    </main>
  );
}