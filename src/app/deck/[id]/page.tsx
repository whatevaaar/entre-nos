import { notFound } from "next/navigation";
import { DECKS, getDeck } from "@/data/decks";
import GameScreen from "@/components/GameScreen";

export function generateStaticParams() {
  return DECKS.map((d) => ({ id: d.id }));
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const deck = getDeck(params.id);
  return { title: deck ? `${deck.nombre} — Entre Nos` : "Entre Nos" };
}

export default function DeckPage({ params }: { params: { id: string } }) {
  const deck = getDeck(params.id);
  if (!deck) notFound();
  return <GameScreen deck={deck} />;
}
