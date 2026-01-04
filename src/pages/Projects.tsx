function Projects() {
  return (
    <div className="bg-[#E5E5E5] min-h-screen py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-4 uppercase">Our Projects</h1>
        <p className="text-center text-gray-700 mb-12 text-lg">
          Check out our latest work and see what we've built for our clients
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
            <div
              key={item}
              className="aspect-square bg-[#E57373] border-4 border-black rounded-lg hover:scale-105 transition-transform cursor-pointer"
            >
              <div className="w-full h-full flex items-center justify-center text-white text-xl font-bold">
                Project {item}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Projects;
