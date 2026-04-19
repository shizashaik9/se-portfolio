import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const links = [
    { path: "/", name: "Home" },
    { path: "/unit1", name: "Unit 1" },
    { path: "/unit2", name: "Unit 2" },
    { path: "/unit3", name: "Unit 3" },
    { path: "/unit4", name: "Unit 4" },
    { path: "/unit5", name: "Unit 5" },
  ];

  return (
    <div className="w-64 h-screen bg-gradient-to-b from-gray-900 to-black text-white p-6 shadow-lg">
      <h1 className="text-2xl font-bold mb-8">SE Portfolio</h1>

      <nav className="flex flex-col gap-3">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`p-2 rounded-lg transition ${
              location.pathname === link.path
                ? "bg-blue-500"
                : "hover:bg-gray-700"
            }`}
          >
            {link.name}
          </Link>
        ))}
      </nav>
    </div>
  );
}