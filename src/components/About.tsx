import { GraduationCap, Heart, Lightbulb, Target } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-24 lg:py-32 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Image */}
          <div className="relative order-2 lg:order-1">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-br from-purple-100 to-blue-100">
              <img 
                src="https://images.unsplash.com/photo-1540921304892-aae50a14c9a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwc3R1ZHlpbmclMjBwbGFubmVyJTIwZGVza3xlbnwxfHx8fDE3NzA2MDU0MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Design workspace"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Decorative Card */}
            <div className="absolute -right-6 bottom-12 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 max-w-[200px]">
              <div className="text-4xl font-bold text-purple-600 mb-1">100+</div>
              <div className="text-sm text-gray-600">Hours of Design Work</div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-8 order-1 lg:order-2">
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                About Me
              </div>
              
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight">
                Designing with Purpose & Passion
              </h2>
            </div>

            <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
              <p>
                I'm a <span className="font-semibold text-gray-900">2CP student at ENSIA</span>, 
                deeply passionate about UI/UX design and creating digital experiences that make 
                a difference in people's lives.
              </p>
              
              <p>
                My journey in design is driven by curiosity and a desire to solve real-world 
                problems through thoughtful, user-centered solutions. I believe great design 
                is invisible—it just works.
              </p>

              <p>
                Currently seeking internship opportunities to apply my skills in a professional 
                environment and contribute to meaningful projects.
              </p>
            </div>

            {/* Value Props */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Lightbulb className="text-purple-600" size={24} />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 mb-1">Creative Thinker</div>
                  <div className="text-sm text-gray-600">Innovative solutions to complex problems</div>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Heart className="text-blue-600" size={24} />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 mb-1">User-Focused</div>
                  <div className="text-sm text-gray-600">Empathy-driven design approach</div>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                  <Target className="text-indigo-600" size={24} />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 mb-1">Detail-Oriented</div>
                  <div className="text-sm text-gray-600">Precision in every pixel</div>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center">
                  <GraduationCap className="text-pink-600" size={24} />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 mb-1">Fast Learner</div>
                  <div className="text-sm text-gray-600">Always growing and evolving</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
