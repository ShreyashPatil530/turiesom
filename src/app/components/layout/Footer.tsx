export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">Turiesom</h3>
          <p className="text-sm">Explore the world with us. Best prices, trusted guides, and unforgettable memories.</p>
        </div>
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-brand-500">About Us</a></li>
            <li><a href="#" className="hover:text-brand-500">Destinations</a></li>
            <li><a href="#" className="hover:text-brand-500">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Newsletter</h4>
          <div className="flex">
            <input type="email" placeholder="Your email" className="w-full px-4 py-2 rounded-l-lg bg-slate-800 border-none outline-none text-white" />
            <button className="bg-brand-500 px-4 py-2 rounded-r-lg text-white font-medium">Subscribe</button>
          </div>
        </div>
      </div>
      <div className="text-center mt-12 text-xs text-slate-500">
        &copy; 2026 SP Turiesom Inc. All rights reserved.
      </div>
    </footer>
  );
};