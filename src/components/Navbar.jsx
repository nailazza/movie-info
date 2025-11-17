import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-black text-white p-4 flex justify-center gap-6 shadow-lg">
      <Link className="hover:text-yellow-400" to="/">Home</Link>
      <Link className="hover:text-yellow-400" to="/profile">Profile</Link>
    </nav>
  );
}
