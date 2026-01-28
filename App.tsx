
import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  ChevronRight,
  Code,
  Shield,
  Briefcase,
  GraduationCap,
  Heart,
  Terminal
} from 'lucide-react';
import { 
  PERSONAL_INFO, 
  EDUCATION_DATA, 
  PROJECTS_DATA, 
  EXPERIENCE_DATA, 
  SKILLS_DATA,
  INTERESTS,
  HOBBIES 
} from './constants';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'experience', 'projects', 'skills', 'education'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top >= -100 && rect.top <= 300;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <span className="text-xl font-bold flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <Terminal size={18} />
            </div>
            <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent uppercase tracking-tight">
              {PERSONAL_INFO.name}
            </span>
          </span>
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            {['Home', 'Experience', 'Projects', 'Skills', 'Education'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`transition-colors ${
                  activeSection === item.toLowerCase() 
                    ? 'text-indigo-600' 
                    : 'text-slate-600 hover:text-indigo-600'
                }`}
              >
                {item}
              </a>
            ))}
          </div>
          <a 
            href={`mailto:${PERSONAL_INFO.email}`}
            className="px-5 py-2.5 bg-indigo-600 text-white rounded-full text-sm font-semibold hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100"
          >
            Contact
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 min-h-[80vh] flex items-center">
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold mb-8 uppercase tracking-widest border border-indigo-100 animate-pulse">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            <span>Available for new projects</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 leading-tight max-w-4xl">
            Architecting <span className="text-indigo-600">Future-Ready</span> <br className="hidden md:block" /> Digital Landscapes.
          </h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mb-12 font-medium leading-relaxed">
            A journey in <span className="text-slate-900 font-semibold underline decoration-cyan-400 underline-offset-4">Full-Stack Development</span> and <span className="text-slate-900 font-semibold underline decoration-indigo-400 underline-offset-4">Cybersecurity</span> at {PERSONAL_INFO.college}.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4">
             <a href="#projects" className="px-10 py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center space-x-3 shadow-xl hover:shadow-2xl">
               <span>Explore Projects</span>
               <ChevronRight size={20} />
             </a>
             <a href="#experience" className="px-10 py-4 bg-white text-slate-900 border border-slate-200 rounded-xl font-bold hover:bg-slate-50 transition-all flex items-center justify-center shadow-sm">
               Experience
             </a>
          </div>

          <div className="mt-16 flex flex-wrap justify-center gap-6 opacity-60 hover:opacity-100 transition-opacity">
            <SocialLink href={PERSONAL_INFO.github} icon={<Github size={20} />} label="GitHub" />
            <SocialLink href={PERSONAL_INFO.linkedin} icon={<Linkedin size={20} />} label="LinkedIn" />
            <div className="flex items-center space-x-2 px-4 py-2 text-sm text-slate-600 font-medium">
               <MapPin size={16} />
               <span>{PERSONAL_INFO.location}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-white px-4 border-y border-slate-100">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl mb-4"><Briefcase size={28} /></div>
            <h2 className="text-4xl font-extrabold text-slate-900">Career Trajectory</h2>
            <p className="text-slate-500 mt-4 max-w-xl">Professional journey and internships in modern tech industries.</p>
          </div>
          <div className="space-y-10 max-w-4xl mx-auto">
            {EXPERIENCE_DATA.map((exp, idx) => (
              <div key={idx} className="relative pl-10 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-indigo-500/10 hover:before:bg-indigo-500 transition-colors">
                <div className="absolute left-[-10px] top-2 w-5 h-5 rounded-full bg-white border-4 border-indigo-600 shadow-md shadow-indigo-100"></div>
                <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-50/50 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-1">{exp.role}</h3>
                      <p className="text-indigo-600 font-bold flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full"></span>
                        {exp.company}
                      </p>
                    </div>
                    <span className="text-sm font-bold px-4 py-1.5 bg-white text-slate-500 rounded-full border border-slate-200 mt-3 md:mt-0 shadow-sm self-start">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-slate-600 leading-relaxed text-lg">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="p-3 bg-cyan-50 text-cyan-600 rounded-2xl mb-4"><Code size={28} /></div>
            <h2 className="text-4xl font-extrabold text-slate-900">Selected Works</h2>
            <p className="text-slate-500 mt-4 max-w-xl">A collection of projects solving complex real-world problems.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-10">
            {PROJECTS_DATA.map((project, idx) => (
              <div key={idx} className="group bg-white rounded-[2rem] overflow-hidden border border-slate-200 hover:border-indigo-300 hover:shadow-2xl transition-all duration-500 flex flex-col">
                <div className="h-64 overflow-hidden bg-slate-100 relative">
                  <img src={`https://picsum.photos/seed/${project.title}/800/600`} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-8">
                    <div className="flex items-center justify-between w-full">
                      <span className="text-white font-bold text-lg">Detailed Case Study</span>
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-900 shadow-lg hover:scale-110 transition-transform">
                        <ExternalLink size={20} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-8 flex-grow flex flex-col">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50/50 px-3 py-1.5 rounded-lg border border-indigo-100">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 text-base leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills & Stats */}
      <section id="skills" className="py-24 bg-slate-900 text-white px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-indigo-500/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-cyan-500/10 blur-[120px] rounded-full"></div>
        
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-20 relative z-10">
          <div>
            <div className="flex items-center space-x-3 mb-10">
              <div className="p-3 bg-indigo-500/20 text-indigo-400 rounded-2xl border border-indigo-500/20"><Shield size={32} /></div>
              <h2 className="text-4xl font-extrabold tracking-tight">Technical Stack</h2>
            </div>
            <p className="text-slate-400 mb-12 text-lg leading-relaxed font-medium">
              A comprehensive toolkit focused on high-performance web architectures and defense-in-depth security principles.
            </p>
            <div className="space-y-12">
              {SKILLS_DATA.map((skill, idx) => (
                <div key={idx}>
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-6">{skill.category}</h4>
                  <div className="flex flex-wrap gap-4">
                    {skill.items.map(item => (
                      <span key={item} className="px-6 py-3 bg-slate-800/50 border border-slate-700/50 rounded-2xl hover:border-indigo-500 hover:bg-slate-800 transition-all cursor-default text-sm font-semibold">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex flex-col justify-center">
            <div className="bg-slate-800/40 p-10 rounded-[2.5rem] border border-slate-700/50 backdrop-blur-sm">
               <h3 className="text-2xl font-bold mb-10 flex items-center">
                 <Heart className="mr-3 text-rose-500 fill-rose-500" /> Focus & Culture
               </h3>
               <div className="grid grid-cols-2 gap-12 mb-12">
                 <div>
                    <h4 className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-6">Specializations</h4>
                    <ul className="space-y-4">
                      {INTERESTS.map(int => <li key={int} className="flex items-center text-base font-medium"><div className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-3" /> {int}</li>)}
                    </ul>
                 </div>
                 <div>
                    <h4 className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-6">Lifestyle</h4>
                    <ul className="space-y-4">
                      {HOBBIES.map(hob => <li key={hob} className="flex items-center text-base font-medium"><div className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-3" /> {hob}</li>)}
                    </ul>
                 </div>
               </div>
               <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 p-8 rounded-3xl shadow-2xl shadow-indigo-500/20">
                  <p className="italic text-white text-lg font-medium leading-relaxed">
                    "Bridging the gap between conceptual design and robust technical implementation, with a focus on user privacy and system integrity."
                  </p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-24 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl mb-4"><GraduationCap size={28} /></div>
            <h2 className="text-4xl font-extrabold text-slate-900">Academic Background</h2>
            <p className="text-slate-500 mt-4 max-w-xl">Formative years and academic achievements in Information Technology.</p>
          </div>
          <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-100">
                    <th className="py-6 px-8 text-slate-400 font-bold uppercase text-xs tracking-widest">Examination</th>
                    <th className="py-6 px-8 text-slate-400 font-bold uppercase text-xs tracking-widest">Board</th>
                    <th className="py-6 px-8 text-slate-400 font-bold uppercase text-xs tracking-widest">Institution</th>
                    <th className="py-6 px-8 text-slate-400 font-bold uppercase text-xs tracking-widest text-center">Year</th>
                    <th className="py-6 px-8 text-slate-400 font-bold uppercase text-xs tracking-widest text-right">Results</th>
                  </tr>
                </thead>
                <tbody>
                  {EDUCATION_DATA.map((edu, idx) => (
                    <tr key={idx} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/30 transition-colors">
                      <td className="py-8 px-8 font-extrabold text-slate-900 text-lg">{edu.examination}</td>
                      <td className="py-8 px-8 text-slate-600 font-medium">{edu.university}</td>
                      <td className="py-8 px-8 text-slate-600 font-medium">{edu.institute}</td>
                      <td className="py-8 px-8 text-slate-500 text-center font-bold">{edu.year}</td>
                      <td className="py-8 px-8 text-right">
                        <span className="inline-block px-5 py-2 bg-green-50 text-green-700 font-bold rounded-2xl text-sm border border-green-100">
                          {edu.score}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer className="bg-white border-t border-slate-100 pt-24 pb-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 mb-20">
            <div>
               <h2 className="text-5xl font-extrabold text-slate-900 mb-6">Let's build something <span className="text-indigo-600 underline decoration-indigo-200">exceptional</span>.</h2>
               <p className="text-slate-500 text-xl leading-relaxed max-w-lg mb-10">
                 Currently seeking collaborations for innovative web projects and security audits.
               </p>
               <div className="flex flex-wrap gap-4">
                 <SocialLink href={PERSONAL_INFO.github} icon={<Github size={20} />} label="GitHub" />
                 <SocialLink href={PERSONAL_INFO.linkedin} icon={<Linkedin size={20} />} label="LinkedIn" />
               </div>
            </div>
            <div className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-8">Contact Information</h3>
              <div className="space-y-6">
                 <ContactItem icon={<Mail className="text-indigo-600" />} title="Email Address" value={PERSONAL_INFO.email} href={`mailto:${PERSONAL_INFO.email}`} />
                 <ContactItem icon={<Phone className="text-indigo-600" />} title="Phone Number" value={PERSONAL_INFO.phone} href={`tel:${PERSONAL_INFO.phone}`} />
                 <ContactItem icon={<MapPin className="text-indigo-600" />} title="Location" value={PERSONAL_INFO.location} />
              </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-slate-100 gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white">
                <Terminal size={18} />
              </div>
              <span className="font-bold text-slate-900 uppercase tracking-tighter">{PERSONAL_INFO.name}</span>
            </div>
            <p className="text-slate-400 text-sm font-medium">
              &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Sub-components
const SocialLink: React.FC<{ href: string; icon: React.ReactNode; label: string }> = ({ href, icon, label }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer"
    className="flex items-center space-x-3 px-6 py-3 bg-white border border-slate-200 rounded-2xl text-slate-700 hover:text-indigo-600 hover:border-indigo-600 hover:shadow-xl transition-all duration-300"
    title={label}
  >
    <div className="transition-transform group-hover:scale-110">{icon}</div>
    <span className="text-sm font-bold tracking-wide">{label}</span>
  </a>
);

const ContactItem: React.FC<{ icon: React.ReactNode; title: string; value: string; href?: string }> = ({ icon, title, value, href }) => (
  <div className="flex items-start gap-4">
    <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100">
      {icon}
    </div>
    <div>
      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{title}</h4>
      {href ? (
        <a href={href} className="text-lg font-bold text-slate-900 hover:text-indigo-600 transition-colors">{value}</a>
      ) : (
        <span className="text-lg font-bold text-slate-900">{value}</span>
      )}
    </div>
  </div>
);

export default App;
