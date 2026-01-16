import { galleryImages } from '@/lib/data';

export const Gallery = () => {
  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Travel Gallery</h2>
          <p className="text-slate-600">Captured moments from our travelers</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[600px] md:h-[500px]">
          {galleryImages.map((src, idx) => (
            <div 
              key={idx} 
              className={`relative overflow-hidden rounded-xl group cursor-pointer ${
                idx === 0 ? 'col-span-2 row-span-2' : ''
              }`}
            >
              <img 
                src={src} 
                alt="Gallery" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-bold border border-white px-4 py-2 rounded-full">View</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};