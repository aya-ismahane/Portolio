import { Mail, Linkedin, Github, FileText } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-24 lg:py-32 px-6 bg-gradient-to-b from-white to-purple-50">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium mb-4">
            Get In Touch
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight mb-6">
            Let's Create Something Amazing Together
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            I'm currently looking for internship opportunities. If you think I'd be a good fit 
            for your team, I'd love to hear from you!
          </p>
        </div>

        {/* CTA Card */}
        <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl border border-gray-100 mb-12">
          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
              <Mail className="text-purple-600" size={32} />
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Ready to work together?
              </h3>
              <p className="text-gray-600">
                Drop me a message and let's discuss your project
              </p>
            </div>

            <a 
              href="mailto:aya.kharcha@ensia.edu.dz"
              className="inline-flex items-center gap-2 px-8 py-4 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-all hover:shadow-lg hover:shadow-purple-600/30"
            >
              <Mail size={20} />
              aya.kharcha@ensia.edu.dz
            </a>
          </div>
        </div>

        {/* Social Links */}
        <div className="grid sm:grid-cols-3 gap-6">
          <a 
            href="https://linkedin.com/in/aya-kharcha"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center p-6 bg-white rounded-2xl border-2 border-gray-100 hover:border-purple-200 transition-all hover:shadow-lg"
          >
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-purple-600 transition-colors">
              <Linkedin className="text-purple-600 group-hover:text-white transition-colors" size={24} />
            </div>
            <span className="font-semibold text-gray-900 mb-1">LinkedIn</span>
            <span className="text-sm text-gray-600">Professional Profile</span>
          </a>

          <a 
            href="https://behance.net/ayakharcha"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center p-6 bg-white rounded-2xl border-2 border-gray-100 hover:border-purple-200 transition-all hover:shadow-lg"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
              <FileText className="text-blue-600 group-hover:text-white transition-colors" size={24} />
            </div>
            <span className="font-semibold text-gray-900 mb-1">Behance</span>
            <span className="text-sm text-gray-600">Design Portfolio</span>
          </a>

          <a 
            href="https://github.com/ayakharcha"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center p-6 bg-white rounded-2xl border-2 border-gray-100 hover:border-purple-200 transition-all hover:shadow-lg"
          >
            <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-gray-900 transition-colors">
              <Github className="text-gray-900 group-hover:text-white transition-colors" size={24} />
            </div>
            <span className="font-semibold text-gray-900 mb-1">GitHub</span>
            <span className="text-sm text-gray-600">Code & Projects</span>
          </a>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 pt-8 border-t border-gray-200">
          <p className="text-gray-600 mb-2">
            Designed & Built with passion by Aya Ismahane Kharcha
          </p>
          <p className="text-sm text-gray-500">
            © 2026 All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
