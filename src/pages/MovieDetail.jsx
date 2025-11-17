import { useParams, Link } from "react-router-dom";

const movies = {
  2: {
    title: "Inception",
    year: "2010",
    description: "A thief who steals corporate secrets through dream-sharing technology is given a chance to erase his past crimes."
  },
  3: {
    title: "The Dark Knight",
    year: "2008",
    description: "Batman faces the Joker, a criminal mastermind who seeks to plunge Gotham City into chaos."
  }
};

export default function MovieDetail() {
  const { id } = useParams();
  const movie = movies[id];

  return (
    <div className="p-6">
      <Link to="/" className="text-blue-500">&larr; Back</Link>

      <h1 className="text-3xl font-bold mt-4">{movie.title}</h1>
      <p className="text-gray-500">{movie.year}</p>

      <p className="mt-4 text-lg">{movie.description}</p>
    </div>
  );
}
