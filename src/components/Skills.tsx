import { 
  Search, 
  PenTool, 
  Layers, 
  Palette, 
  Smartphone, 
  Figma 
} from 'lucide-react';

const skills = [
  {
    icon: Search,
    title: 'UX Research',
    description: 'User interviews, surveys, competitive analysis, and persona development',
    color: 'purple'
  },
  {
    icon: PenTool,
    title: 'Wireframing',
    description: 'Low to high-fidelity wireframes and information architecture',
    color: 'blue'
  },
  {
    icon: Layers,
    title: 'Prototyping',
    description: 'Interactive prototypes and user flow mapping',
    color: 'indigo'
  },
  {
    icon: Palette,
    title: 'UI Design',
    description: 'Visual design, typography, color theory, and brand identity',
    color: 'pink'
  },
  {
    icon: Smartphone,
    title: 'Responsive Design',
    description: 'Mobile-first approach and cross-platform design systems',
    color: 'purple'
  },
  {
    icon: Figma,
    title: 'Figma',
    description: 'Expert in design tools, component libraries, and collaboration',
    color: 'blue'
  }
];

const colorClasses = {
  purple: {
    bg: 'bg-purple-100',
    text: 'text-purple-600',
    hover: 'group-hover:bg-purple-600'
  },
  blue: {
    bg: 'bg-blue-100',
    text: 'text-blue-600',
    hover: 'group-hover:bg-blue-600'
  },
  indigo: {
    bg: 'bg-indigo-100',
    text: 'text-indigo-600',
    hover: 'group-hover:bg-indigo-600'
  },
  pink: {
    bg: 'bg-pink-100',
    text: 'text-pink-600',
    hover: 'group-hover:bg-pink-600'
  }
};

export function Skills() {
  return (
    <section id="skills" className="py-24 lg:py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium mb-4">
            Skills & Expertise
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight mb-4">
            What I Bring to the Table
          </h2>
          <p className="text-lg text-gray-600">
            A comprehensive skill set to create exceptional user experiences
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {skills.map((skill, index) => {
            const colors = colorClasses[skill.color as keyof typeof colorClasses];
            const Icon = skill.icon;
            
            return (
              <div 
                key={index}
                className="group bg-white p-8 rounded-2xl border-2 border-gray-100 hover:border-purple-200 transition-all duration-300 hover:shadow-xl"
              >
                <div className={`w-14 h-14 ${colors.bg} ${colors.hover} rounded-2xl flex items-center justify-center mb-6 transition-colors`}>
                  <Icon className={`${colors.text} group-hover:text-white transition-colors`} size={28} />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {skill.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {skill.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Tools Section */}
        <div className="mt-16 pt-16 border-t border-gray-100">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Tools & Software</h3>
            <p className="text-gray-600">Technologies I work with regularly</p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {['Figma', 'Adobe XD', 'Illustrator', 'Photoshop', 'Miro', 'FigJam', 'Notion', 'Maze'].map((tool) => (
              <div 
                key={tool}
                className="px-6 py-3 bg-gray-50 hover:bg-purple-50 border border-gray-200 hover:border-purple-200 rounded-full text-gray-700 hover:text-purple-700 font-medium transition-all"
              >
                {tool}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
