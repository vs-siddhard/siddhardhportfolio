import { motion, useInView } from 'motion/react';
import { useRef, useEffect, useState } from 'react';
import { ThreeDCard } from './ThreeDCard';

function CountUpAnimation({ end, duration = 2 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const nodeRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(nodeRef, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let startTime: number | null = null;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isInView, end, duration]);
  return <span ref={nodeRef}>{count}</span>;
}

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const stats = [
    { number: 4, label: 'Success Projects', suffix: '' },
    { number: 20, label: 'Skills', suffix: '+' },
    { number: 10, label: 'Certifications', suffix: '+' },
  ];

  return (
    <section id="about" ref={ref} className="min-h-screen bg-transparent py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 50 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl lg:text-8xl tracking-tight mb-4">
            <span className="text-white">ABOUT ME</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-white/70 to-transparent mx-auto"></div>
        </motion.div>
        <div className="about-content-grid grid md:grid-cols-2 gap-12 items-stretch mb-20">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="relative w-full max-w-md mx-auto">
              <motion.div className="absolute -inset-4 bg-gradient-to-r from-gray-400 to-gray-600 rounded-lg blur opacity-20" animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 3, repeat: Infinity }} />
              <ThreeDCard>
                <img src="/sid.jpeg" alt="Portrait of Shanmukha Siddhardh Sai" className="relative block w-full rounded-lg shadow-2xl" />
              </ThreeDCard>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.4 }} className="about-copy-card glass-panel rounded-3xl p-7 md:p-9 space-y-6 text-white">
            <h3 className="about-name-heading text-3xl md:text-4xl text-white">Hi, I'm <span className="text-white/75">Shanmukha Siddhard Sai</span></h3>
            <div className="about-copy-body space-y-4 text-white/70">
              <p>I'm a third-year B.Tech student specializing in Artificial Intelligence and Machine Learning at Gayatri Vidya Parishad College of Engineering, Visakhapatnam. I'm passionate about exploring emerging technologies, building meaningful solutions, and understanding how AI can solve real-world problems. I enjoy experimenting with new ideas and continuously expanding my technical knowledge.</p>
              <p>Beyond academics, I love working on projects that combine AI, creativity, and user experience. My interests include machine learning, frontend development, UI/UX design, and research. I believe in learning by building, staying curious, and turning ideas into practical solutions that make a difference.</p>
            </div>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, y: 50 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.6 }} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }} whileHover={{ scale: 1.05, y: -10 }} className="glass-panel glass-panel-hover rounded-2xl p-8 text-center text-white relative overflow-hidden group">
              <motion.div className="absolute inset-0 bg-gradient-to-r from-gray-700 to-gray-600 opacity-0 group-hover:opacity-100 transition-opacity" initial={false} />
              <div className="relative z-10">
                <div className="text-5xl md:text-6xl mb-2"><CountUpAnimation end={stat.number} />{stat.suffix}</div>
                <div className="text-gray-300 tracking-wider text-sm">{stat.label}</div>
              </div>
              <motion.div className="absolute bottom-0 left-0 w-full h-1 bg-white" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 1, delay: 1 + index * 0.2 }} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
