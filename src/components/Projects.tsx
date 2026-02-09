import { ProjectCard } from './ProjectCard';

interface ProjectsProps {
  onViewCaseStudy: (projectId: string) => void;
}

const projects = [
  {
    id: 'wed-hall',
    title: 'Wed Hall',
    description: 'A comprehensive wedding hall booking platform that simplifies the venue selection process for couples planning their special day.',
    category: 'Featured Project',
    tags: ['UX Research', 'Wireframing', 'Prototyping', 'UI Design'],
    image: 'https://images.unsplash.com/photo-1761120789207-c08a10afb864?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwaGFsbCUyMGVsZWdhbnQlMjB2ZW51ZXxlbnwxfHx8fDE3NzA2NTMwODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    featured: true,
    liveUrl: 'https://wed-hall-0i6w.onrender.com/'
  },
  {
    id: 'food-delivery',
    title: 'QuickBite - Food Delivery App',
    description: 'A modern food delivery application focused on speed and simplicity, connecting hungry customers with local restaurants.',
    category: 'Concept Project',
    tags: ['User Flow', 'Prototyping', 'UI Design', 'Mobile Design'],
    image: 'https://images.unsplash.com/photo-1729860649884-40ec104f9dfd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZGVsaXZlcnklMjBhcHAlMjBtb2JpbGUlMjBwaG9uZXxlbnwxfHx8fDE3NzA2NDgxOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    featured: false
  },
  {
    id: 'ai-study-planner',
    title: 'StudySync - AI Study Planner',
    description: 'An intelligent study planning tool that helps students organize their learning schedule and track progress effectively.',
    category: 'Concept Project',
    tags: ['UX Research', 'Information Architecture', 'UI Design', 'Design System'],
    image: 'https://images.unsplash.com/photo-1540921304892-aae50a14c9a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwc3R1ZHlpbmclMjBwbGFubmVyJTIwZGVza3xlbnwxfHx8fDE3NzA2MDU0MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    featured: false
  },
  {
    id: 'event-dashboard',
    title: 'EventPro - Management Dashboard',
    description: 'A comprehensive event management dashboard for organizers to plan, track, and execute successful events.',
    category: 'Concept Project',
    tags: ['Dashboard Design', 'Data Visualization', 'UX Design', 'Responsive Design'],
    image: 'https://images.unsplash.com/photo-1517857612127-f33b2b246bd6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldmVudCUyMG1hbmFnZW1lbnQlMjBkYXNoYm9hcmQlMjBzY3JlZW58ZW58MXx8fHwxNzcwNjUzMDgyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    featured: false
  }
];

export function Projects({ onViewCaseStudy }: ProjectsProps) {
  const featuredProject = projects.find(p => p.featured);
  const otherProjects = projects.filter(p => !p.featured);

  return (
    <section id="projects" className="py-24 lg:py-32 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium mb-4">
            My Work
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-gray-600">
            Explore my design projects showcasing user-centered solutions and creative problem-solving
          </p>
        </div>

        {/* Featured Project */}
        {featuredProject && (
          <div className="mb-16">
            <ProjectCard 
              project={featuredProject} 
              onViewCaseStudy={onViewCaseStudy}
              variant="featured"
            />
          </div>
        )}

        {/* Other Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {otherProjects.map((project) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              onViewCaseStudy={onViewCaseStudy}
            />
          ))}
        </div>
      </div>
    </section>
  );
}