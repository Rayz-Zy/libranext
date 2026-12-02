import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container py-5 text-center">
      <div className="p-5 bg-white rounded-3 shadow-sm">
        <h1 className="display-6 fw-bold text-danger">Livre introuvable</h1>
        <p className="text-body-secondary mb-4">Le livre que vous recherchez n'existe pas ou a été retiré du catalogue</p>
        <Link href="/livres" className="btn btn-primary">
          Retourner au catalogue
        </Link>
      </div>
    </main>
  );
}