const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

export async function getLivres() {
  const res = await fetch(`${BASE_URL}/api/livres`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error("Impossible de charger le catalogue des livres");
  }
  return res.json();
}

export async function getLivre(id) {
  const res = await fetch(`${BASE_URL}/api/livres/${id}`, { cache: "no-store" });
  if (res.status === 404) {
    return null;
  }
  if (!res.ok) {
    throw new Error("Erreur lors de la récupération du livre");
  }
  return res.json();
}