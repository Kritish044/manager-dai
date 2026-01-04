import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="bg-[#E5E5E5]">
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 flex justify-center">
            <div className="pixel-mushroom">
              <svg width="200" height="200" viewBox="0 0 200 200" className="mx-auto">
                <rect x="60" y="40" width="80" height="20" fill="black" />
                <rect x="50" y="60" width="100" height="20" fill="black" />
                <rect x="40" y="80" width="120" height="20" fill="black" />
                <rect x="30" y="100" width="140" height="20" fill="black" />

                <rect x="70" y="50" width="60" height="10" fill="#E57373" />
                <rect x="60" y="70" width="80" height="10" fill="#E57373" />
                <rect x="50" y="90" width="100" height="10" fill="#E57373" />
                <rect x="40" y="110" width="120" height="10" fill="#E57373" />

                <rect x="80" y="70" width="20" height="10" fill="white" />
                <rect x="100" y="70" width="20" height="10" fill="white" />

                <rect x="70" y="120" width="60" height="20" fill="black" />
                <rect x="70" y="140" width="60" height="20" fill="white" />
                <rect x="70" y="160" width="60" height="20" fill="white" />

                <rect x="60" y="170" width="20" height="10" fill="black" />
                <rect x="80" y="170" width="20" height="10" fill="black" />
                <rect x="100" y="170" width="20" height="10" fill="black" />
                <rect x="120" y="170" width="20" height="10" fill="black" />
              </svg>
            </div>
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
              className="bg-[#76C893] hover:bg-[#5eb87a] text-white font-bold py-3 px-8 rounded-lg transition-colors uppercase"
            >
              Lets start
            </Link>
            <Link
              to="/projects"
              className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-3 px-8 rounded-lg transition-colors uppercase"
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
