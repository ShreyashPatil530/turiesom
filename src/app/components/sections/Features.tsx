export const Features = () => {
  return (
    <section className="py-20 bg-white border-y border-slate-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Why Choose Turiesom?</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">We provide the best service to make your journey unforgettable.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {/* Feature 1 */}
          <div className="text-center p-6 rounded-2xl hover:bg-slate-50 transition duration-300">
            <div className="w-16 h-16 bg-brand-100 text-brand-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl">
              ✈️
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Best Travel Guides</h3>
            <p className="text-slate-600 leading-relaxed">Our local experts show you hidden gems that standard tourists miss.</p>
          </div>

          {/* Feature 2 */}
          <div className="text-center p-6 rounded-2xl hover:bg-slate-50 transition duration-300">
            <div className="w-16 h-16 bg-brand-100 text-brand-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl">
              🛡️
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">100% Secure</h3>
            <p className="text-slate-600 leading-relaxed">We ensure your safety and security throughout your journey with 24/7 support.</p>
          </div>

          {/* Feature 3 */}
          <div className="text-center p-6 rounded-2xl hover:bg-slate-50 transition duration-300">
            <div className="w-16 h-16 bg-brand-100 text-brand-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl">
              💎
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Best Price Guarantee</h3>
            <p className="text-slate-600 leading-relaxed">We offer the most competitive prices without compromising on quality.</p>
          </div>
        </div>
      </div>
    </section>
  );
};