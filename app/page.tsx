export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-gray-900">Manuel Margarito</div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#about" className="text-gray-600 hover:text-gray-900 transition-colors">About</a>
              <a href="#experience" className="text-gray-600 hover:text-gray-900 transition-colors">Experience</a>
              <a href="#skills" className="text-gray-600 hover:text-gray-900 transition-colors">Skills</a>
              <a href="#projects" className="text-gray-600 hover:text-gray-900 transition-colors">Projects</a>
              <a href="#contact" className="px-6 py-2 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                ERRCS Specialist & Technical Designer
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Dedicated and detail-oriented ERRCS specialist with a five-year track record of success. 
                Expert in AutoCAD, iBwave design, and Python data analysis with a background in Architectural 
                and Building Sciences.
              </p>
              <div className="flex gap-4">
                <a href="#contact" className="px-8 py-3 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors font-medium">
                  Get in Touch
                </a>
                <a href="#projects" className="px-8 py-3 border-2 border-gray-900 text-gray-900 rounded-full hover:bg-gray-50 transition-colors font-medium">
                  View Work
                </a>
              </div>
            </div>
            <div className="flex-shrink-0">
              <img 
                src="/profile.jpg" 
                alt="Manuel Margarito" 
                className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">About Me</h2>
          <div className="max-w-3xl mx-auto text-lg text-gray-700 leading-relaxed space-y-4">
            <p>
              Dedicated and detail-oriented ERRCS specialist with a five-year track record of success. 
              Extensive experience working with FDNY regulations and processes, including the crucial role 
              of a liaison for expediting the filing and commissioning of test reports. Committed to maintaining 
              the highest level of accuracy and adherence to safety protocols.
            </p>
            <p>
              With a Bachelor's degree in Architectural and Building Sciences/Technology from City Tech CUNY, 
              I combine technical expertise with practical problem-solving skills. I'm passionate about leveraging 
              technology to design efficient and compliant emergency communication systems.
            </p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Experience</h2>
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="border-l-4 border-gray-900 pl-8 py-4">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Drafter/ERRCS Junior Engineer</h3>
                  <p className="text-lg text-gray-600">Firecom Inc. | Woodside, NY</p>
                </div>
                <span className="text-gray-600 font-medium">October 2018 - Present</span>
              </div>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Work closely with engineers to design and produce engineering drawings for fire alarm systems</li>
                <li>Collaborate with expeditors to complete filings and inspection requests efficiently</li>
                <li>Design ERRCS systems using industry-standard programs like AutoCAD and iBwave</li>
                <li>Maintain compliance with FDNY regulations and safety protocols</li>
                <li>Serve as liaison for expediting the filing and commissioning of test reports</li>
              </ul>
            </div>

            <div className="border-l-4 border-gray-400 pl-8 py-4">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Sales Associate</h3>
                  <p className="text-lg text-gray-600">Staples | Jackson Heights, NY</p>
                </div>
                <span className="text-gray-600 font-medium">June 2017 - August 2017</span>
              </div>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Maintained clean and organized sales floor to enhance customer experience</li>
                <li>Restocked shelves and ensured product displays were visually appealing</li>
                <li>Assisted customers with product selection and provided knowledgeable recommendations</li>
                <li>Processed transactions accurately using point-of-sale systems</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Skills & Technologies</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Design & Engineering</h3>
              <ul className="space-y-2 text-gray-700">
                <li>ERRCS Design & IBwave</li>
                <li>AutoCAD Drafting</li>
                <li>Electrical Drafting</li>
                <li>Fire Alarm Systems</li>
                <li>Building Sciences</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Programming & Analysis</h3>
              <ul className="space-y-2 text-gray-700">
                <li>Python Programming</li>
                <li>Data Analysis (Pandas)</li>
                <li>Mathematics</li>
                <li>Problem Solving</li>
                <li>Computer Literacy</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Professional Skills</h3>
              <ul className="space-y-2 text-gray-700">
                <li>Adobe Suite</li>
                <li>FDNY Regulations</li>
                <li>Team Collaboration</li>
                <li>Technical Documentation</li>
                <li>Project Coordination</li>
              </ul>
            </div>
          </div>
          
          {/* Certifications */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Certifications</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h4 className="font-bold text-gray-900 mb-2">IBwave Level 1 Certificate</h4>
                <p className="text-sm text-gray-600">iBwave Solutions</p>
                <p className="text-sm text-gray-500 mt-1">Valid: Jan 2024 - Jan 2027</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h4 className="font-bold text-gray-900 mb-2">Data Analysis with Pandas</h4>
                <p className="text-sm text-gray-600">Codecademy</p>
                <p className="text-sm text-gray-500 mt-1">Completed: Dec 2024</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h4 className="font-bold text-gray-900 mb-2">Learn Python 3</h4>
                <p className="text-sm text-gray-600">Codecademy</p>
                <p className="text-sm text-gray-500 mt-1">Completed: Nov 2024</p>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Education</h3>
            <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-sm border border-gray-200">
              <h4 className="text-xl font-bold text-gray-900 mb-2">Bachelor of Technology</h4>
              <p className="text-lg text-gray-700 mb-2">Architectural and Building Sciences/Technology</p>
              <p className="text-gray-600">City Tech CUNY | Brooklyn, NY</p>
              <p className="text-gray-500 mt-2">Graduated: May 2018</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Featured Projects & Expertise</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white border-2 border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center">
                <svg className="w-24 h-24 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">ERRCS System Design</h3>
                <p className="text-gray-600 mb-4">Emergency Responder Radio Communication Systems for high-rise buildings, ensuring compliance with FDNY regulations.</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">IBwave</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">AutoCAD</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">FDNY</span>
                </div>
              </div>
            </div>

            <div className="bg-white border-2 border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                <svg className="w-24 h-24 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Engineering Documentation</h3>
                <p className="text-gray-600 mb-4">Technical drawings and documentation for fire alarm systems, electrical systems, and building infrastructure.</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">AutoCAD</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Technical Writing</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Compliance</span>
                </div>
              </div>
            </div>

            <div className="bg-white border-2 border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                <svg className="w-24 h-24 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Data Analysis Projects</h3>
                <p className="text-gray-600 mb-4">Python-based data analysis and visualization for engineering metrics and system performance optimization.</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Python</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Pandas</span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">Analysis</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Get In Touch</h2>
          <div className="max-w-2xl mx-auto">
            <p className="text-xl text-gray-300 mb-12 text-center">
              I'm always interested in hearing about new ERRCS projects, engineering opportunities, 
              and technical collaborations. Let's connect!
            </p>
            <div className="flex flex-col md:flex-row gap-6 justify-center mb-8">
              <a href="mailto:manuel.margarito94@gmail.com" className="px-8 py-4 bg-white text-gray-900 rounded-full hover:bg-gray-100 transition-colors font-medium text-center">
                Email Me
              </a>
              <a href="https://linkedin.com/in/manuel-margarito-80a17a14b/" target="_blank" rel="noopener noreferrer" className="px-8 py-4 border-2 border-white text-white rounded-full hover:bg-white hover:text-gray-900 transition-colors font-medium text-center">
                LinkedIn
              </a>
              <a href="https://bold.pro/my/manuel-margarito-240917220450" target="_blank" rel="noopener noreferrer" className="px-8 py-4 border-2 border-white text-white rounded-full hover:bg-white hover:text-gray-900 transition-colors font-medium text-center">
                Bold Profile
              </a>
            </div>
            <div className="text-center space-y-2 text-gray-300">
              <p className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                646-683-2553
              </p>
              <p className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Ridgewood, NY 11385
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-black text-gray-400">
        <div className="max-w-7xl mx-auto text-center">
          <p>&copy; 2025 Manuel Margarito. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
