export default function Footer() {
  return (
    <footer className="bg-primary text-gray-300 mt-12">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Brand */}
        <div>
          <h3 className="text-2xl font-bold text-white">
            Hotel<span className="text-accent">Hunt</span>
          </h3>
          <p className="text-sm mt-3 text-gray-400">
            Find your perfect stay anywhere in Morocco.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-3">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-accent transition cursor-pointer">
              Home
            </li>
            <li className="hover:text-accent transition cursor-pointer">
              Listings
            </li>
            <li className="hover:text-accent transition cursor-pointer">
              About
            </li>
            <li className="hover:text-accent transition cursor-pointer">
              Login
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-3">
            Contact
          </h4>
          <p className="text-sm text-gray-400">
            Email: contact@stayreact.ma
          </p>
          <p className="text-sm text-gray-400 mt-1">
            Phone: +212 6 00 00 00 00
          </p>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 text-center py-4 text-sm text-gray-500">
        © {new Date().getFullYear()} StayReact. All rights reserved.
      </div>
    </footer>
  );
}
