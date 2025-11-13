import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import CardGrid from "../components/CardGrid";

export default function Home() {
  const [memes, setMemes] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch("https://api.imgflip.com/get_memes")
      .then((res) => res.json())
      .then((data) => {
        const memesData = data.data.memes;
        setMemes(memesData);
        setFiltered(memesData);
      });
  }, []);

  useEffect(() => {
    const results = memes.filter((meme) =>
      meme.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFiltered(results);
  }, [searchTerm, memes]);

  return (
    <div className="w-full flex flex-col">
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <CardGrid memes={filtered} />
    </div>
  );
}
