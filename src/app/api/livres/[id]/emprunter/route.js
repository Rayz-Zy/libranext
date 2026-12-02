import { NextResponse } from "next/server";
import livres from "@/data/livres.json";

export async function POST(_request, { params }) {
  const { id } = await params;
  const livre = livres.find((item) => item.id === Number(id));

  if (!livre) {
    return NextResponse.json({ message: "Livre introuvable" }, { status: 404 });
  }

  if (!livre.disponible) {
    return NextResponse.json({ message: "Ce livre est déjà emprunté" }, { status: 409 });
  }

  livre.disponible = false;
  return NextResponse.json(
    { message: `Vous avez emprunté "${livre.titre}"` },
    { status: 201 }
  );
}