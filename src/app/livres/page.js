import LivreList from "@/components/LivreList";
import { getLivres } from "@/lib/api";

export default async function LivresPage() {
  const livres = await getLivres();

  return (
    <main className="container py-4">
      <h1 className="mb-4">Catalogue</h1>
      <LivreList livres={livres} />
    </main>
  );
}