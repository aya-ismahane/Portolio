import { ArrowRight, Star, ExternalLink } from 'lucide-react';

interface ProjectCardProps {
  project: {
    id: string;
    title: string;
    description: string;
    category: string;
    tags: string[];
    image: string;
    featured?: boolean;
    liveUrl?: string;
  };
  onViewCaseStudy: (projectId: string) => void;
  variant?: 'default' | 'featured';
}

export function ProjectCard({ project, onViewCaseStudy, variant = 'default' }: ProjectCardProps) {
  if (variant === 'featured') {
    return (
      <div className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
        <div className="grid lg:grid-cols-2 gap-0">
          {/* Image */}
          <div className="relative aspect-[4/3] lg:aspect-auto overflow-hidden bg-gradient-to-br from-purple-100 to-blue-100">
            <img 
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute top-6 left-6">
              <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-lg">
                <Star className="text-yellow-500 fill-yellow-500" size={16} />
                <span className="text-sm font-medium text-gray-900">Featured Project</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 lg:p-12 flex flex-col justify-center">
            <div className="space-y-6">
              <div>
                <p className="text-purple-600 font-medium mb-3">{project.category}</p>
                <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span 
                    key={tag}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => onViewCaseStudy(project.id)}
                  className="inline-flex items-center gap-2 px-8 py-4 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-all hover:shadow-lg hover:shadow-purple-600/30 group/btn"
                >
                  View Case Study
                  <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
                
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-white text-purple-600 border-2 border-purple-600 rounded-full hover:bg-purple-50 transition-all group/btn"
                  >
                    View Live Site
                    <ExternalLink size={20} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 border border-gray-100 h-full flex flex-col">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-purple-100 to-blue-100">
        <img 
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex-1 space-y-4">
          <div>
            <p className="text-purple-600 font-medium text-sm mb-2">{project.category}</p>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              {project.title}
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tags.slice(0, 3).map((tag) => (
              <span 
                key={tag}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <button
          onClick={() => onViewCaseStudy(project.id)}
          className="mt-6 inline-flex items-center gap-2 text-purple-600 font-medium hover:gap-3 transition-all group/link"
        >
          View Case Study
          <ArrowRight size={18} className="group-hover/link:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}