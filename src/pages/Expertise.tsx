function Expertise() {
  const expertiseAreas = [
    'Web Development',
    'Mobile Apps',
    'UI/UX Design',
    'Branding',
    'Social Media',
    'SEO Optimization',
  ];

  return (
    <div className="bg-[#E5E5E5] min-h-screen py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-4 uppercase">Our Expertise</h1>
        <p className="text-center text-gray-700 mb-12 text-lg">
          We specialize in creating digital experiences that elevate your brand
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {expertiseAreas.map((area, index) => (
            <div
              key={index}
              className="aspect-square bg-[#E57373] border-4 border-black rounded-lg hover:scale-105 transition-transform cursor-pointer flex items-center justify-center"
            >
              <div className="text-white text-2xl font-bold text-center px-4">{area}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Expertise;
