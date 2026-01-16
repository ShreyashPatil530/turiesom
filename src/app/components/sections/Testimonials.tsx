export const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Jenkins",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
      rating: 5,
      text: "The trip to Bali was magical! Turiesom handled everything perfectly. Highly recommended!",
      destination: "Bali, Indonesia"
    },
    {
      id: 2,
      name: "Michael Chen",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
      rating: 5,
      text: "Amazing experience in Switzerland. The guides were knowledgeable and the views were breathtaking.",
      destination: "Swiss Alps"
    },
    {
      id: 3,
      name: "Emma Wilson",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80",
      rating: 5,
      text: "Booking was so easy, and the customer service team was incredibly helpful throughout.",
      destination: "Japan"
    },
    {
      id: 4,
      name: "James Martinez",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
      rating: 5,
      text: "Best vacation ever! Everything was perfectly planned and executed. Worth every penny!",
      destination: "Greece"
    },
    {
      id: 5,
      name: "Lisa Anderson",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
      rating: 5,
      text: "Professional service, beautiful destinations, and unforgettable memories. Thank you!",
      destination: "Italy"
    },
    {
      id: 6,
      name: "David Brown",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80",
      rating: 5,
      text: "Had an incredible time exploring new places. Will definitely book with Turiesom again!",
      destination: "Spain"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-b from-slate-50 to-white scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-slate-900 mb-4">What Travelers Say</h2>
          <p className="text-slate-600 text-lg">Real reviews from our happy customers who explored the world with us</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map(testimonial => (
            <div 
              key={testimonial.id}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 group border border-slate-100 hover:border-brand-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-slate-700 italic mb-6 text-sm leading-relaxed">"{testimonial.text}"</p>

              {/* User Info */}
              <div className="flex items-center gap-4 pt-6 border-t border-slate-100">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-14 h-14 rounded-full object-cover shadow-md"
                />
                <div>
                  <h4 className="font-bold text-slate-800 group-hover:text-brand-600 transition">{testimonial.name}</h4>
                  <p className="text-xs text-slate-500">📍 {testimonial.destination}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16 pt-12 border-t border-slate-200">
          <h3 className="text-3xl font-bold text-slate-900 mb-4">Ready for Your Adventure?</h3>
          <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied travelers who have discovered amazing destinations with Turiesom. Book your next trip today!
          </p>
          <button className="bg-gradient-to-r from-brand-500 to-brand-600 text-white px-8 py-3 rounded-full font-bold hover:from-brand-600 hover:to-brand-700 transition shadow-lg hover:shadow-xl">
            Explore Destinations
          </button>
        </div>
      </div>
    </section>
  );
};