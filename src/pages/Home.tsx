import { Link } from 'react-router-dom';
import hero from '../assets/hero_section.png';

function Home() {
  return (
    <div className="bg-[#E5E5E5]">
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 flex justify-center">
            <img src={hero} alt="hero section image" className='w-90 h-90' />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            We build your <span className="text-blue-600">site</span> with style and keep your{' '}
            <span className="text-blue-600">socials</span>
            <br />
            worthwhile—making your brand shine mile after mile.
          </h1>

          <div className="flex justify-center space-x-4 mt-8">
            <Link
              to="/contact"
              className="bg-[#38B000] hover:bg-[#315c3e] text-white font-bold py-3 px-8 rounded-lg transition-colors uppercase"
            >
              Lets start
            </Link>
            <Link
              to="/projects"
              className="bg-[#38B00033] hover:bg-[#2a680d33] text-black font-bold py-3 px-8 rounded-lg transition-colors uppercase"
            >
              Our Work
            </Link>
          </div>
        </div>
      </section>  

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 uppercase">Expertise</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="aspect-square bg-[#E57373] border-4 border-black rounded-lg hover:scale-105 transition-transform"
              ></div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8 uppercase">Why choose us?</h2>
          <div className="bg-white border-4 border-black rounded-3xl overflow-hidden">
            <div className="bg-[#E57373] h-96"></div>
            <div className="p-8 text-center">
              <p className="text-xl font-bold">Hear from our clients.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 uppercase">Our recent projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="aspect-square bg-[#E57373] border-4 border-black rounded-lg hover:scale-105 transition-transform"
              ></div>
            ))}
          </div>
          <div className="text-center">
            <Link
              to="/projects"
              className="inline-block bg-[#E57373] hover:bg-[#d65f5f] text-white font-bold py-3 px-8 rounded-lg transition-colors uppercase border-2 border-black"
            >
              View more
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
