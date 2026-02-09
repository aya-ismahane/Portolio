import { ArrowLeft, Calendar, Users, Target, ExternalLink } from 'lucide-react';

interface CaseStudyProps {
  projectId: string;
  onBack: () => void;
}

export function CaseStudy({ projectId, onBack }: CaseStudyProps) {
  // Mock data for different projects
  const caseStudies: Record<string, any> = {
    'wed-hall': {
      title: 'Wed Hall',
      subtitle: 'Wedding Hall Booking Platform',
      liveUrl: 'https://wed-hall-0i6w.onrender.com/',
      hero: 'https://images.unsplash.com/photo-1642132652806-8aa09801c2ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwbW9ja3VwJTIwZGVzaWduJTIwdWl8ZW58MXx8fHwxNzcwNjY5ODI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      overview: 'A comprehensive digital platform designed to simplify wedding hall booking.',
      duration: '3 months',
      role: 'UI/UX Designer',
      tools: ['Figma', 'Miro', 'Notion'],
      colors: {
        primary: '#8B5CF6',
        secondary: '#EC4899',
        accent: '#F59E0B',
        neutral: '#6B7280'
      },
      designImages: [
        'https://images.unsplash.com/photo-1761122827167-159d1d272313?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlZnJhbWUlMjBza2V0Y2glMjBkZXNpZ258ZW58MXx8fHwxNzcwNTc4ODk5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWdtYSUyMGRlc2lnbiUyMGludGVyZmFjZXxlbnwxfHx8fDE3NzA2NTUzNDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1657812159055-7bae416f386d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ24lMjBsYXlvdXQlMjBzY3JlZW5zfGVufDF8fHx8MTc3MDY2OTgzMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1764406562219-105937cc3f95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwaW50ZXJmYWNlJTIwZGVzaWduJTIwbW9ja3VwfGVufDF8fHx8MTc3MDU2OTE1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
      ]
    },
    'food-delivery': {
      title: 'QuickBite',
      subtitle: 'Food Delivery Application',
      hero: 'https://images.unsplash.com/photo-1759765299418-02dfc7a6ad75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjB1aSUyMGRlc2lnbiUyMHNjcmVlbnN8ZW58MXx8fHwxNzcwNjY5ODI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      overview: 'A modern food delivery app focused on speed and simplicity.',
      duration: '6 weeks',
      role: 'UI/UX Designer',
      tools: ['Figma', 'Adobe Illustrator'],
      colors: {
        primary: '#EF4444',
        secondary: '#F59E0B',
        accent: '#10B981',
        neutral: '#6B7280'
      },
      designImages: [
        'https://images.unsplash.com/photo-1677506048148-0c914dd8197b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1eCUyMGRlc2lnbiUyMHByb2Nlc3MlMjBib2FyZHxlbnwxfHx8fDE3NzA2Njk4Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1627757757997-369fb38812e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcHAlMjBwcm90b3R5cGUlMjBkZXNpZ24lMjBsYXlvdXR8ZW58MXx8fHwxNzcwNjY5ODMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWdtYSUyMGRlc2lnbiUyMGludGVyZmFjZXxlbnwxfHx8fDE3NzA2NTUzNDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1562601555-513820e5d0eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjBzeXN0ZW0lMjBjb21wb25lbnRzJTIwdWl8ZW58MXx8fHwxNzcwNjE5MjI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
      ]
    },
    'ai-study-planner': {
      title: 'StudySync',
      subtitle: 'AI-Powered Study Planner',
      hero: 'https://images.unsplash.com/photo-1665470909939-959569b20021?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkYXNoYm9hcmQlMjBpbnRlcmZhY2UlMjBkZXNpZ258ZW58MXx8fHwxNzcwNjY5ODI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      overview: 'An intelligent study planning tool helping students organize their learning.',
      duration: '8 weeks',
      role: 'UI/UX Designer',
      tools: ['Figma', 'FigJam', 'Maze'],
      colors: {
        primary: '#6366F1',
        secondary: '#8B5CF6',
        accent: '#06B6D4',
        neutral: '#6B7280'
      },
      designImages: [
        'https://images.unsplash.com/photo-1764406562219-105937cc3f95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwaW50ZXJmYWNlJTIwZGVzaWduJTIwbW9ja3VwfGVufDF8fHx8MTc3MDU2OTE1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1657812159055-7bae416f386d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ24lMjBsYXlvdXQlMjBzY3JlZW5zfGVufDF8fHx8MTc3MDY2OTgzMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWdtYSUyMGRlc2lnbiUyMGludGVyZmFjZXxlbnwxfHx8fDE3NzA2NTUzNDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1642132652806-8aa09801c2ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwbW9ja3VwJTIwZGVzaWduJTIwdWl8ZW58MXx8fHwxNzcwNjY5ODI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
      ]
    },
    'event-dashboard': {
      title: 'EventPro',
      subtitle: 'Event Management Dashboard',
      hero: 'https://images.unsplash.com/photo-1665470909939-959569b20021?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkYXNoYm9hcmQlMjBpbnRlcmZhY2UlMjBkZXNpZ258ZW58MXx8fHwxNzcwNjY5ODI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      overview: 'A comprehensive dashboard for event organizers to plan and execute events.',
      duration: '10 weeks',
      role: 'UI/UX Designer',
      tools: ['Figma', 'Miro', 'Notion'],
      colors: {
        primary: '#3B82F6',
        secondary: '#8B5CF6',
        accent: '#10B981',
        neutral: '#6B7280'
      },
      designImages: [
        'https://images.unsplash.com/photo-1642132652806-8aa09801c2ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwbW9ja3VwJTIwZGVzaWduJTIwdWl8ZW58MXx8fHwxNzcwNjY5ODI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1627757757997-369fb38812e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcHAlMjBwcm90b3R5cGUlMjBkZXNpZ24lMjBsYXlvdXR8ZW58MXx8fHwxNzcwNjY5ODMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1764406562219-105937cc3f95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwaW50ZXJmYWNlJTIwZGVzaWduJTIwbW9ja3VwfGVufDF8fHx8MTc3MDU2OTE1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1657812159055-7bae416f386d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ24lMjBsYXlvdXQlMjBzY3JlZW5zfGVufDF8fHx8MTc3MDY2OTgzMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
      ]
    }
  };

  const study = caseStudies[projectId] || caseStudies['wed-hall'];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
          <button 
            onClick={onBack}
            className="inline-flex items-center gap-2 text-gray-600 hover:text-purple-600 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Projects
          </button>
        </div>
      </div>

      {/* Hero */}
      <div className="pt-24 pb-16 px-6 bg-gradient-to-b from-purple-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
              {study.title}
            </h1>
            <p className="text-xl text-gray-600">{study.subtitle}</p>
            <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
              {study.overview}
            </p>
          </div>

          <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src={study.hero}
              alt={study.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Project Info */}
          <div className="grid sm:grid-cols-3 gap-6 mt-12">
            <div className="bg-white p-6 rounded-2xl border border-gray-100">
              <div className="flex items-center gap-3 mb-2">
                <Calendar className="text-purple-600" size={24} />
                <span className="font-semibold text-gray-900">Duration</span>
              </div>
              <p className="text-gray-600">{study.duration}</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100">
              <div className="flex items-center gap-3 mb-2">
                <Users className="text-purple-600" size={24} />
                <span className="font-semibold text-gray-900">Role</span>
              </div>
              <p className="text-gray-600">{study.role}</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100">
              <div className="flex items-center gap-3 mb-2">
                <Target className="text-purple-600" size={24} />
                <span className="font-semibold text-gray-900">Tools</span>
              </div>
              <p className="text-gray-600">{study.tools.join(', ')}</p>
            </div>
          </div>

          {/* Live Link Button */}
          {study.liveUrl && (
            <div className="mt-8 text-center">
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-all hover:shadow-lg hover:shadow-purple-600/30"
              >
                <ExternalLink size={20} />
                View Live Website
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Design Showcase - Visual Focus */}
      <div className="max-w-6xl mx-auto px-6 py-16 space-y-16">
        {/* Design Images Grid */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Design Showcase</h2>
          <div className="space-y-8">
            {study.designImages.map((image: string, index: number) => (
              <div key={index} className="aspect-video rounded-2xl overflow-hidden shadow-xl bg-gray-100">
                <img 
                  src={image}
                  alt={`${study.title} design ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Design System */}
        <section className="pt-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Design System</h2>
          
          <div className="space-y-8">
            {/* Colors */}
            <div className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-3xl border border-purple-100">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">Color Palette</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto">
                <div>
                  <div 
                    className="h-32 rounded-2xl shadow-lg mb-3"
                    style={{ backgroundColor: study.colors.primary }}
                  ></div>
                  <p className="text-sm font-medium text-gray-900 text-center">Primary</p>
                  <p className="text-xs text-gray-600 text-center">{study.colors.primary}</p>
                </div>
                <div>
                  <div 
                    className="h-32 rounded-2xl shadow-lg mb-3"
                    style={{ backgroundColor: study.colors.secondary }}
                  ></div>
                  <p className="text-sm font-medium text-gray-900 text-center">Secondary</p>
                  <p className="text-xs text-gray-600 text-center">{study.colors.secondary}</p>
                </div>
                <div>
                  <div 
                    className="h-32 rounded-2xl shadow-lg mb-3"
                    style={{ backgroundColor: study.colors.accent }}
                  ></div>
                  <p className="text-sm font-medium text-gray-900 text-center">Accent</p>
                  <p className="text-xs text-gray-600 text-center">{study.colors.accent}</p>
                </div>
                <div>
                  <div 
                    className="h-32 rounded-2xl shadow-lg mb-3"
                    style={{ backgroundColor: study.colors.neutral }}
                  ></div>
                  <p className="text-sm font-medium text-gray-900 text-center">Neutral</p>
                  <p className="text-xs text-gray-600 text-center">{study.colors.neutral}</p>
                </div>
              </div>
            </div>

            {/* Typography */}
            <div className="bg-gray-50 p-8 rounded-3xl">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">Typography</h3>
              <div className="space-y-4 max-w-3xl mx-auto">
                <div className="text-5xl font-bold text-center">Aa</div>
                <div className="text-center space-y-2">
                  <div className="text-4xl font-bold">Heading 1</div>
                  <div className="text-3xl font-semibold">Heading 2</div>
                  <div className="text-2xl font-medium">Heading 3</div>
                  <div className="text-xl">Body Large</div>
                  <div className="text-base text-gray-600">Body Regular</div>
                  <div className="text-sm text-gray-500">Body Small</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Footer CTA */}
      <div className="bg-gradient-to-b from-white to-purple-50 py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Interested in working together?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Let's discuss how I can contribute to your team
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={onBack}
              className="px-8 py-4 bg-white text-gray-900 rounded-full border-2 border-gray-200 hover:border-purple-600 hover:text-purple-600 transition-all"
            >
              View More Projects
            </button>
            <button 
              onClick={() => {
                onBack();
                setTimeout(() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="px-8 py-4 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-all hover:shadow-lg hover:shadow-purple-600/30"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}