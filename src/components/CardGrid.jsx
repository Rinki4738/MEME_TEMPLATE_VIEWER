import Card from "./Cards";

export default function CardGrid({ memes }) {
  return (
    <div className="grid gap-6 px-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {memes.map((meme) => (
        <Card key={meme.id} meme={meme} />
      ))}
    </div>
  );
}
