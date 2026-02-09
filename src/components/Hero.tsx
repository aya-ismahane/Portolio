import { ArrowRight, Download } from 'lucide-react';

export function Hero() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-6 pt-20 bg-gradient-to-b from-purple-50/50 to-white">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                <span className="w-2 h-2 bg-purple-600 rounded-full animate-pulse"></span>
                Available for Internship
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-gray-900">
                Aya Ismahane
                <br />
                <span className="text-purple-600">Kharcha</span>
              </h1>
              
              <p className="text-xl lg:text-2xl text-gray-600">
                UI/UX Designer | 2CP Student at ENSIA
              </p>
            </div>

            <p className="text-lg text-gray-600 max-w-xl leading-relaxed">
              Passionate about crafting intuitive digital experiences that solve real problems. 
              I combine creative thinking with user-centered design principles to build 
              meaningful and impactful solutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={scrollToProjects}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-all hover:shadow-lg hover:shadow-purple-600/30"
              >
                View Projects
                <ArrowRight size={20} />
              </button>
              
              <button 
                onClick={scrollToContact}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-gray-900 rounded-full border-2 border-gray-200 hover:border-purple-600 hover:text-purple-600 transition-all"
              >
                Contact Me
              </button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div>
                <div className="text-3xl font-bold text-gray-900">4+</div>
                <div className="text-sm text-gray-600">Projects</div>
              </div>
              <div className="h-12 w-px bg-gray-200"></div>
              <div>
                <div className="text-3xl font-bold text-gray-900">2CP</div>
                <div className="text-sm text-gray-600">Student at ENSIA</div>
              </div>
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div className="relative">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-32 h-32 bg-purple-200 rounded-full blur-3xl opacity-50"></div>
              <div className="absolute -bottom-4 -left-4 w-40 h-40 bg-blue-200 rounded-full blur-3xl opacity-50"></div>
              
              {/* Main Image Container */}
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-purple-100 to-blue-100 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1753162658479-cdf7ebaa7f7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGRlc2lnbmVyJTIwc3R1ZGVudHxlbnwxfHx8fDE3NzA2NTMwODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Aya Ismahane Kharcha"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white px-6 py-4 rounded-2xl shadow-xl border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-medium text-gray-900">Open to opportunities</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
