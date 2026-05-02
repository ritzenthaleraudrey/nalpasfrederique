export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 w-full bg-gradient-to-r from-blue-500 via-pink-500 to-orange-400 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between">
        
        <p className="text-sm font-medium">
          © {new Date().getFullYear()} - Audrey Ritzenthaler
        </p>

        <div className="flex gap-6 mt-2 md:mt-0">
          <a href="#" className="hover:text-yellow-300 transition">
            Accueil
          </a>
          <a href="#" className="hover:text-yellow-300 transition">
            Galerie
          </a>
          <a href="#" className="hover:text-yellow-300 transition">
            Contact
          </a>
        </div>

      </div>
    </footer>
  );
}