import React, { useState } from 'react';
import { portfolioData } from './data/portfolioData';
import Navbar from './components/Navbar';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload, FaMapMarkerAlt, FaPhone, FaGraduationCap, FaBriefcase, FaCertificate, FaJsSquare, FaReact, FaNodeJs, FaPython, FaJava } from 'react-icons/fa';
import { SiMongodb, SiTailwindcss } from 'react-icons/si';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

function App() {
  const { intro, reflection, careerPlan, cv, certificates } = portfolioData;

  const exportPDF = async () => {
    const element = document.getElementById('portfolio-content');
    const canvas = await html2canvas(element, { scale: 1.5 });
    const data = canvas.toDataURL('image/jpeg');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(data, 'JPEG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('Dilmi_Sansala_Portfolio.pdf');
  };

  const exportCV = async () => {
    const element = document.getElementById('cv-container');
    const canvas = await html2canvas(element, { scale: 1.5 });
    const data = canvas.toDataURL('image/jpeg');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(data, 'JPEG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('Dilmi_Sansala_CV.pdf');
  };

  return (
    <div className="bg-slate-900 min-h-screen text-slate-200 font-sans selection:bg-emerald-500 selection:text-slate-900 overflow-x-hidden">
      <Navbar />

      <div id="portfolio-content" className="bg-slate-900 text-slate-200">

        {/* HERO SECTION */}
        <section id="home" className="min-h-screen flex items-center relative pt-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/30 rounded-full blur-[120px] animate-blob"></div>
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-emerald-600/30 rounded-full blur-[120px] animate-blob animation-delay-2000"></div>

          <div className="max-w-6xl mx-auto px-6 relative z-10 w-full">
            <div className="flex flex-col md:flex-row items-center justify-between gap-12">

              <div className="flex-1 text-left order-2 md:order-1 mt-12 md:mt-0">
                <h2 className="text-emerald-400 font-bold tracking-widest uppercase mb-4 text-sm animate-pulse-slow">Final Year Undergraduate</h2>
                <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
                  Hi, I'm <br />
                  <span className="bg-gradient-to-r from-blue-400 via-emerald-400 to-emerald-200 bg-clip-text text-transparent">
                    {intro.fullName}.
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-slate-300 max-w-xl mb-8 leading-relaxed border-l-4 border-emerald-500 pl-4 bg-slate-800/30 py-2 rounded-r-lg">
                  {intro.degree}
                </p>
                <div className="flex flex-wrap gap-4">
                  <a href="#about" className="px-8 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold rounded-full transition-all hover:scale-105 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                    Explore My Journey
                  </a>
                  <button onClick={exportPDF} className="px-8 py-3 bg-slate-800/50 hover:bg-slate-700/80 backdrop-blur-md text-white font-bold rounded-full border border-slate-600 transition-all flex items-center gap-2 hover:scale-105 shadow-xl">
                    <FaDownload size={20} /> Export PDF
                  </button>
                </div>
                <div className="flex gap-6 mt-12">
                  <a href={intro.linkedin} className="text-slate-400 hover:text-blue-400 hover:-translate-y-1 transition-all"><FaLinkedin size={28} /></a>
                  <a href={intro.github} className="text-slate-400 hover:text-white hover:-translate-y-1 transition-all"><FaGithub size={28} /></a>
                  <a href="#contact" className="text-slate-400 hover:text-pink-400 hover:-translate-y-1 transition-all"><FaEnvelope size={28} /></a>
                </div>
              </div>

              <div className="flex-1 md:order-2 flex justify-center md:justify-end animate-float">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full blur opacity-25 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
                  <div className="relative w-64 h-64 md:w-96 md:h-96 rounded-full border-4 border-slate-800 overflow-hidden shadow-2xl bg-slate-800 flex items-center justify-center">
                    <img
                      src="/profile.jpg"
                      alt="Dilmi Sansala"
                      className="w-full h-full object-cover z-10"
                      onError={(e) => { e.target.style.display = 'none'; document.getElementById('img-fallback').style.display = 'flex'; }}
                    />
                    <div id="img-fallback" className="absolute inset-0 hidden flex-col items-center justify-center bg-slate-800 text-center p-6">
                      <span className="text-4xl mb-2">📸</span>
                      <p className="text-sm font-bold text-slate-300">Photo Missing</p>
                      <p className="text-xs text-slate-500 mt-2">Please add profile.jpg into the public folder!</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-24 bg-slate-800/20 border-t border-slate-800 relative">
          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-16 flex items-center gap-4">
              <span className="w-12 h-[4px] bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full"></span> About Me
            </h2>

            <div className="grid lg:grid-cols-2 gap-16">
              <div className="space-y-8">
                <div className="bg-slate-800/40 p-8 rounded-3xl border border-slate-700 hover:border-emerald-500/50 transition-colors shadow-lg">
                  <p className="text-slate-300 text-lg leading-relaxed">
                    {intro.bio}
                  </p>
                </div>

                <div className="bg-gradient-to-br from-emerald-900/40 to-blue-900/40 p-8 rounded-3xl border border-emerald-500/20 shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl"></div>
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    🎯 Career Objective
                  </h3>
                  <p className="text-emerald-100/80 leading-relaxed font-medium">
                    {intro.careerObjective}
                  </p>
                </div>
              </div>

              <div className="space-y-12">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                    Technical Skills 💻
                  </h3>
                  <div className="space-y-5">
                    {intro.skills.map((skill, index) => (
                      <div key={index}>
                        <div className="flex justify-between text-sm font-medium mb-1">
                          <span className="text-slate-200 flex items-center gap-2">
                            {skill.name === "JavaScript" && <FaJsSquare className="text-yellow-400 text-lg" />}
                            {skill.name === "React.js" && <FaReact className="text-cyan-400 text-lg" />}
                            {skill.name === "Node.js" && <FaNodeJs className="text-green-500 text-lg" />}
                            {skill.name === "MongoDB" && <SiMongodb className="text-emerald-500 text-lg" />}
                            {skill.name === "Python" && <FaPython className="text-blue-500 text-lg" />}
                            {skill.name === "Java" && <FaJava className="text-red-500 text-lg" />}
                            {skill.name === "Tailwind CSS" && <SiTailwindcss className="text-teal-400 text-lg" />}
                            {skill.name}
                          </span>
                          <span className="text-slate-400">{skill.percent}%</span>
                        </div>
                        <div className="w-full bg-slate-700 rounded-full h-2.5 shadow-inner">
                          <div
                            className={`h-2.5 rounded-full ${skill.color} relative overflow-hidden`}
                            style={{ width: `${skill.percent}%` }}>
                            <div className="absolute inset-0 bg-white/20 w-full animate-[pulse_2s_ease-in-out_infinite]"></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                    My Interests 🚀
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {intro.interests.map((interest, index) => (
                      <div key={index} className="flex items-center gap-2 px-4 py-2 bg-slate-800 border border-slate-600 rounded-xl shadow-md hover:-translate-y-1 hover:border-blue-400 hover:shadow-blue-500/20 transition-all cursor-default">
                        <span className="text-xl">{interest.icon}</span>
                        <span className="text-slate-200 font-medium">{interest.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* REFLECTION SECTION */}
        <section id="reflection" className="py-24 relative overflow-hidden bg-slate-900 border-t border-slate-800">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/10 via-slate-900 to-slate-900"></div>

          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">Reflective Journal</h2>
              <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">Charting my intellectual and professional growth throughout the IT4070 Professional Practice module.</p>
            </div>

            <div className="relative w-full max-w-4xl mx-auto">
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-blue-500 via-emerald-500 to-purple-500 -translate-x-1/2 opacity-30 shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>

              <div className="space-y-12 md:space-y-24">

                <div className="relative flex flex-col md:flex-row items-center justify-between group">
                  <div className="md:w-[45%] order-2 md:order-1 flex justify-end text-left md:text-right mt-6 md:mt-0">
                    <div className="bg-slate-800/60 p-8 rounded-3xl border border-blue-500/30 shadow-[0_10px_30px_rgba(59,130,246,0.1)] backdrop-blur-sm group-hover:-translate-y-2 group-hover:border-blue-400/60 transition-all">
                      <h3 className="text-2xl font-bold text-blue-400 mb-4 inline-flex items-center gap-3 md:flex-row-reverse">
                        <span className="text-3xl">📘</span> Lessons Learned
                      </h3>
                      <p className="text-slate-300 leading-relaxed font-medium">{reflection.learnedTopics}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full border-4 border-slate-900 bg-blue-500 hidden md:flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.8)] z-10 hover:scale-125 transition-transform">
                    <span className="text-white font-bold">1</span>
                  </div>
                  <div className="md:w-[45%] order-1 md:order-2"></div>
                </div>

                <div className="relative flex flex-col md:flex-row items-center justify-between group">
                  <div className="md:w-[45%] order-1"></div>
                  <div className="absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full border-4 border-slate-900 bg-emerald-500 hidden md:flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.8)] z-10 hover:scale-125 transition-transform">
                    <span className="text-white font-bold">2</span>
                  </div>
                  <div className="md:w-[45%] order-2 mt-6 md:mt-0 text-left">
                    <div className="bg-slate-800/60 p-8 rounded-3xl border border-emerald-500/30 shadow-[0_10px_30px_rgba(16,185,129,0.1)] backdrop-blur-sm group-hover:-translate-y-2 group-hover:border-emerald-400/60 transition-all">
                      <h3 className="text-2xl font-bold text-emerald-400 mb-4 flex items-center gap-3">
                        <span className="text-3xl">🚀</span> Improved Skills
                      </h3>
                      <p className="text-slate-300 leading-relaxed font-medium">{reflection.improvedSkills}</p>
                    </div>
                  </div>
                </div>

                <div className="relative flex flex-col md:flex-row items-center justify-between group">
                  <div className="md:w-[45%] order-2 md:order-1 flex justify-end text-left md:text-right mt-6 md:mt-0">
                    <div className="bg-slate-800/60 p-8 rounded-3xl border border-pink-500/30 shadow-[0_10px_30px_rgba(236,72,153,0.1)] backdrop-blur-sm group-hover:-translate-y-2 group-hover:border-pink-400/60 transition-all">
                      <h3 className="text-2xl font-bold text-pink-400 mb-4 inline-flex items-center gap-3 md:flex-row-reverse">
                        <span className="text-3xl">🧗</span> Challenges Overcome
                      </h3>
                      <p className="text-slate-300 leading-relaxed font-medium">{reflection.challenges}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full border-4 border-slate-900 bg-pink-500 hidden md:flex items-center justify-center shadow-[0_0_20px_rgba(236,72,153,0.8)] z-10 hover:scale-125 transition-transform">
                    <span className="text-white font-bold">3</span>
                  </div>
                  <div className="md:w-[45%] order-1 md:order-2"></div>
                </div>

                <div className="relative flex flex-col md:flex-row items-center justify-between group">
                  <div className="md:w-[45%] order-1"></div>
                  <div className="absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full border-4 border-slate-900 bg-purple-500 hidden md:flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.8)] z-10 hover:scale-125 transition-transform">
                    <span className="text-white font-bold">4</span>
                  </div>
                  <div className="md:w-[45%] order-2 mt-6 md:mt-0 text-left">
                    <div className="bg-slate-800/60 p-8 rounded-3xl border border-purple-500/30 shadow-[0_10px_30px_rgba(168,85,247,0.1)] backdrop-blur-sm group-hover:-translate-y-2 group-hover:border-purple-400/60 transition-all">
                      <h3 className="text-2xl font-bold text-purple-400 mb-4 flex items-center gap-3">
                        <span className="text-3xl">🔮</span> Future Perspective
                      </h3>
                      <p className="text-slate-300 leading-relaxed font-medium">{reflection.futureImprovements}</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* CAREER PLAN SECTION */}
        <section id="career" className="py-24 bg-slate-800/30 border-y border-slate-800">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-16 text-center">Career Roadmap</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-slate-900 border border-slate-700 p-8 rounded-3xl shadow-2xl relative mt-8 md:mt-0 transition-transform hover:-translate-y-2 group">
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-400 to-emerald-600 text-slate-900 px-6 py-2 rounded-full font-bold shadow-lg shadow-emerald-500/30">SHORT-TERM</div>
                <ul className="mt-8 space-y-6">
                  {careerPlan.shortTermGoals.map((g, i) => (
                    <li key={i} className="flex gap-4">
                      <div className="w-3 h-3 mt-1.5 bg-emerald-500 rounded-full shrink-0 shadow-[0_0_10px_rgba(16,185,129,0.8)] group-hover:scale-125 transition-transform"></div>
                      <div>
                        <p className="text-slate-200 font-medium">{g.goal}</p>
                        <p className="text-slate-500 text-xs mt-1 uppercase tracking-wider font-bold">{g.timeline}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-900 border border-slate-700 p-8 rounded-3xl shadow-2xl relative mt-8 md:mt-0 md:-translate-y-6 transition-transform hover:-translate-y-8 group">
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-400 to-blue-600 text-white px-6 py-2 rounded-full font-bold shadow-lg shadow-blue-500/30">MEDIUM-TERM</div>
                <ul className="mt-8 space-y-6">
                  {careerPlan.mediumTermGoals.map((g, i) => (
                    <li key={i} className="flex gap-4">
                      <div className="w-3 h-3 mt-1.5 bg-blue-500 rounded-full shrink-0 shadow-[0_0_10px_rgba(59,130,246,0.8)] group-hover:scale-125 transition-transform"></div>
                      <div>
                        <p className="text-slate-200 font-medium">{g.goal}</p>
                        <p className="text-slate-500 text-xs mt-1 uppercase tracking-wider font-bold">{g.timeline}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-900 border border-slate-700 p-8 rounded-3xl shadow-2xl relative mt-8 md:mt-0 transition-transform hover:-translate-y-2 group">
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-400 to-purple-600 text-white px-6 py-2 rounded-full font-bold shadow-lg shadow-purple-500/30">LONG-TERM</div>
                <ul className="mt-8 space-y-6">
                  {careerPlan.longTermGoals.map((g, i) => (
                    <li key={i} className="flex gap-4">
                      <div className="w-3 h-3 mt-1.5 bg-purple-500 rounded-full shrink-0 shadow-[0_0_10px_rgba(168,85,247,0.8)] group-hover:scale-125 transition-transform"></div>
                      <div>
                        <p className="text-slate-200 font-medium">{g.goal}</p>
                        <p className="text-slate-500 text-xs mt-1 uppercase tracking-wider font-bold">{g.timeline}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CV / RESUME SECTION */}
        <section id="cv" className="py-24 relative">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-16 text-center">Curriculum Vitae</h2>

            <div id="cv-container" className="bg-slate-800/80 p-8 md:p-12 rounded-[2rem] border border-slate-700 shadow-2xl backdrop-blur-xl relative overflow-hidden">
              <div className="absolute -right-20 -bottom-20 text-[20rem] text-slate-700/10 font-black pointer-events-none select-none">CV</div>

              <div className="mb-12 border-b border-slate-700 pb-8 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
                  <div className="flex items-center gap-6">
                    <img src="/profile.jpg" alt="Profile" className="w-24 h-24 rounded-full border-2 border-emerald-500 object-cover shadow-[0_0_15px_rgba(16,185,129,0.3)]" />
                    <div>
                      <h3 className="text-4xl font-extrabold text-white mb-1">{intro.fullName}</h3>
                      <p className="text-emerald-400 font-bold text-lg mb-2">{intro.degree}</p>
                      <div className="flex flex-wrap gap-4 text-slate-400">
                        <a href={intro.linkedin} className="flex items-center gap-1 hover:text-blue-400 text-sm transition-colors"><FaLinkedin /> LinkedIn</a>
                        <a href={intro.github} className="flex items-center gap-1 hover:text-white text-sm transition-colors"><FaGithub /> GitHub</a>
                        <a href={`mailto:${intro.email}`} className="flex items-center gap-1 hover:text-pink-400 text-sm transition-colors"><FaEnvelope /> Email</a>
                      </div>
                    </div>
                  </div>
                  <button onClick={exportCV} data-html2canvas-ignore="true" className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold rounded-xl transition-all flex items-center gap-2 hover:scale-105 shadow-lg">
                    <FaDownload /> Download CV
                  </button>
                </div>
                <p className="text-slate-300 leading-relaxed text-lg max-w-4xl mb-8">{cv.summary}</p>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-slate-400 text-sm font-bold tracking-wider uppercase mb-2">Core Competencies</h4>
                    <div className="flex flex-wrap gap-2">
                      {cv.technicalSkills.map((skill, index) => (
                        <span key={index} className="px-3 py-1 bg-slate-900 border border-slate-600 rounded text-emerald-300 text-sm">{skill}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-slate-400 text-sm font-bold tracking-wider uppercase mb-2 mt-4">Soft Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {cv.softSkills.map((skill, index) => (
                        <span key={index} className="px-3 py-1 bg-blue-900/30 border border-blue-900/50 rounded text-blue-300 text-sm">{skill}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-16 relative z-10">
                <div className="space-y-12">
                  <div>
                    <h4 className="flex items-center gap-3 text-2xl font-bold text-white mb-6">
                      <FaGraduationCap className="text-blue-500" /> Education
                    </h4>
                    <div className="border-l-2 border-slate-700 ml-3 pl-6 space-y-8">
                      {cv.education.map((e, i) => (
                        <div key={i} className="relative">
                          <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-blue-500 border-4 border-slate-800 shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
                          <span className="bg-blue-500/20 text-blue-400 text-xs font-bold px-3 py-1 rounded-full">{e.year}</span>
                          <h5 className="text-white font-bold text-lg mt-3">{e.institute}</h5>
                          <p className="text-emerald-400 mt-1 font-medium">{e.title}</p>
                          <p className="text-slate-400 mt-2 text-sm leading-relaxed">{e.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-3 text-2xl font-bold text-white mb-6">
                      <FaBriefcase className="text-emerald-500" /> Experience
                    </h4>
                    <div className="border-l-2 border-slate-700 ml-3 pl-6 space-y-8">
                      {cv.experience.map((exp, i) => (
                        <div key={i} className="relative">
                          <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-emerald-500 border-4 border-slate-800 shadow-[0_0_10px_rgba(16,185,129,0.8)]"></div>
                          <span className="bg-emerald-500/20 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full">{exp.year}</span>
                          <h5 className="text-white font-bold text-lg mt-3">{exp.role}</h5>
                          <p className="text-emerald-400 mt-1 font-medium">{exp.company}</p>
                          <p className="text-slate-400 mt-2 text-sm leading-relaxed">{exp.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-12">
                  <div>
                    <h4 className="flex items-center gap-3 text-2xl font-bold text-white mb-6">
                      <FaMapMarkerAlt className="text-pink-500" /> Notable Projects
                    </h4>
                    <div className="space-y-6">
                      {cv.projects.map((p, i) => (
                        <div key={i} className="bg-slate-900/50 p-6 rounded-2xl border border-slate-700/50 hover:border-pink-500/50 transition-colors">
                          <h5 className="text-white font-bold text-lg mb-2">{p.title}</h5>
                          <p className="text-slate-400 text-sm leading-relaxed mb-4">{p.desc}</p>
                          <div className="text-xs font-semibold text-pink-400 bg-pink-500/10 inline-block px-3 py-1 rounded">
                            Tech: {p.tech}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-3 text-2xl font-bold text-white mb-6">
                      <FaCertificate className="text-purple-500" /> Certificates
                    </h4>
                    <div className="space-y-6">
                      {certificates.map((c, i) => (
                        <div key={i} className="bg-slate-900/50 p-6 rounded-2xl border border-slate-700/50 hover:border-purple-500/50 transition-colors">
                          <div className="flex justify-between items-start mb-2">
                            <h5 className="text-white font-bold text-lg leading-tight">{c.title}</h5>
                            <span className="bg-purple-500/20 text-purple-400 text-xs font-bold px-2 py-1 rounded shrink-0">{c.date}</span>
                          </div>
                          <p className="text-purple-300/80 text-sm font-medium mb-3">{c.issuer}</p>
                          <p className="text-slate-400 text-sm italic border-l-2 border-purple-500/30 pl-3">{c.note}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-24 bg-gradient-to-b from-slate-900 to-slate-950 border-t border-slate-800">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-8">Get In Touch</h2>
            <p className="text-slate-400 text-lg mb-12">I'm currently looking for new opportunities, my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!</p>

            <div className="flex flex-col sm:flex-row justify-center gap-6 mb-16">
              <a href={`mailto:${intro.email}`} className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold rounded-2xl transition-all hover:scale-105 shadow-[0_0_20px_rgba(16,185,129,0.3)] flex items-center justify-center gap-3">
                <FaEnvelope size={20} /> Say Hello!
              </a>
              <div className="px-8 py-4 bg-slate-800 border border-slate-700 rounded-2xl flex items-center justify-center gap-3 text-slate-300">
                <FaPhone size={20} className="text-emerald-400" /> {intro.phone}
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="py-8 border-t border-slate-800 text-center bg-slate-950">
          <p className="text-slate-500 font-medium">Designed & Built by <span className="text-emerald-500">{intro.fullName}</span></p>
          <p className="text-slate-700 text-sm mt-2">© {new Date().getFullYear()} All Rights Reserved.</p>
        </footer>

      </div>
    </div>
  );
}

export default App;
