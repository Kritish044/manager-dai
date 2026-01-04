function About() {
  return (
    <div className="bg-[#E5E5E5] min-h-screen py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-4 uppercase">About Us</h1>
        <p className="text-center text-gray-700 mb-12 text-lg">
          We're a creative digital agency passionate about building exceptional experiences
        </p>

        <div className="bg-white border-4 border-black rounded-lg p-8 mb-8">
          <h2 className="text-3xl font-bold mb-4">Our Story</h2>
          <p className="text-gray-700 mb-4 leading-relaxed">
            We started with a simple mission: to help brands shine in the digital world. Our team of
            creative designers and developers work together to build websites and digital
            experiences that make an impact.
          </p>
          <p className="text-gray-700 leading-relaxed">
            From startups to established businesses, we've helped countless clients bring their
            vision to life with style and creativity.
          </p>
        </div>

        <div className="bg-white border-4 border-black rounded-lg p-8 mb-8">
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-700 leading-relaxed">
            We build your site with style and keep your socials worthwhile—making your brand shine
            mile after mile. Every project is an opportunity to create something unique and
            memorable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {['Creative', 'Innovative', 'Reliable'].map((value, index) => (
            <div
              key={index}
              className="bg-[#E57373] border-4 border-black rounded-lg p-8 text-center hover:scale-105 transition-transform"
            >
              <h3 className="text-2xl font-bold text-white">{value}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;
