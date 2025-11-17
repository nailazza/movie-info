import { Link } from "react-router-dom";

const movies = [
  {
    id: 2,
    title: "Inception",
    year: "2010",
    poster: "https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg"
  },
  {
    id: 3,
    title: "The Dark Knight",
    year: "2008",
    poster: "https://image.tmdb.org/t/p/w500/1hRoyzDtpgMU7Dz4JF22RANzQO7.jpg"
  }
];

export default function Home() {
  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold text-center mb-4">Movie Info</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {movies.map((movie) => (
          <Link key={movie.id} to={`/movie/${movie.id}`}>
            <div className="bg-white rounded-lg shadow-md p-2 hover:scale-105 transition cursor-pointer">
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full h-auto rounded"
              />
              <h3 className="text-xl font-semibold mt-2">{movie.title}</h3>
              <p className="text-gray-500">{movie.year}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
