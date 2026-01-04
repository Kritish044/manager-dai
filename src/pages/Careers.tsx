function Careers() {
  const positions = [
    { title: 'Frontend Developer', type: 'Full-time', location: 'Remote' },
    { title: 'Backend Developer', type: 'Full-time', location: 'Remote' },
    { title: 'UI/UX Designer', type: 'Contract', location: 'Remote' },
    { title: 'Social Media Manager', type: 'Part-time', location: 'Remote' },
  ];

  return (
    <div className="bg-[#E5E5E5] min-h-screen py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-4 uppercase">Join Our Team</h1>
        <p className="text-center text-gray-700 mb-12 text-lg">
          We're always looking for talented individuals to join our growing team
        </p>

        <div className="space-y-6">
          {positions.map((position, index) => (
            <div
              key={index}
              className="bg-white border-4 border-black rounded-lg p-6 hover:scale-102 transition-transform"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold mb-2">{position.title}</h3>
                  <div className="flex space-x-4 text-gray-600">
                    <span className="bg-[#E57373] text-white px-3 py-1 rounded text-sm font-bold">
                      {position.type}
                    </span>
                    <span className="text-sm flex items-center">{position.location}</span>
                  </div>
                </div>
                <button className="bg-[#76C893] hover:bg-[#5eb87a] text-white font-bold py-2 px-6 rounded-lg transition-colors uppercase">
                  Apply
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Careers;
