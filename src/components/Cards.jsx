export default function Card({ meme }) {
  const price = (Math.random() * 100).toFixed(2);

  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-xl transition p-4 flex flex-col">
      <img
        src={meme.url}
        alt={meme.name}
        className="rounded-lg w-full object-contain mb-3"
      />
      <h2 className="text-lg font-semibold text-gray-800 mb-1">{meme.name}</h2>
      {/* <p className="text-gray-500 mb-3">$ {price}</p>
      <button className="mt-auto bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition">
        View Details
      </button> */}
    </div>
  );
}
