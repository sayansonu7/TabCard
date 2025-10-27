import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HelpCircle } from 'lucide-react';

type Tab = 'about' | 'experiences' | 'recommended';

const tabs = [
  { id: 'about' as Tab, label: 'About Me' },
  { id: 'experiences' as Tab, label: 'Experiences' },
  { id: 'recommended' as Tab, label: 'Recommended' },
];

const content = {
  about: "Hello! I'm Sayan Pal, a software developer from West Bengal, India. I completed my B.Tech from Techno Main Salt Lake in 2025.\n\nI'm passionate about building efficient and scalable applications, and I love working with modern technologies to solve real-world problems.",
  experiences: "I specialize in full-stack software development with expertise in React, Node.js, Express, TypeScript, and databases like PostgreSQL and MongoDB. My experience includes developing robust web applications, optimizing performance, and implementing secure backend solutions.\n\nI focus on writing clean, maintainable code and delivering high-quality software that meets user needs.",
  recommended: "I'd highly recommend exploring modern web technologies like React for frontend development and Node.js with Express for backend services. These tools can significantly improve development efficiency and application performance.\n\nFeel free to reach out for collaboration or to discuss how we can build something amazing together.",
};

export default function AboutMeWidget() {
  const [activeTab, setActiveTab] = useState<Tab>('about');
  const [tabDimensions, setTabDimensions] = useState<{ width: number; left: number }[]>([]);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const updateDimensions = () => {
      const dimensions = tabRefs.current.map((ref) => {
        if (ref) {
          return {
            width: ref.offsetWidth,
            left: ref.offsetLeft
          };
        }
        return { width: 0, left: 0 };
      });
      setTabDimensions(dimensions);
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  const getTabIndex = (tab: Tab) => tabs.findIndex(t => t.id === tab);
  const activeIndex = getTabIndex(activeTab);
  const activeTabDimension = tabDimensions[activeIndex];

  return (
    <div className="relative bg-[#363C43] rounded-[18.89px] p-[25px] shadow-[8px_8px_24px_0px_rgba(0,0,0,0.4)]">
      <button type="button" title="Help" className="absolute top-[17px] left-[20px] w-[24px] h-[24px] flex items-center justify-center rounded-full bg-[#171717] text-[#4A4E54] hover:text-gray-400 transition-colors shadow-[4px_4px_8px_rgba(0,0,0,0.4)]">
        <HelpCircle size={16} strokeWidth={2.5} />
      </button>

      <div className="flex justify-center mb-[30px]">
        <div className="relative bg-[#171717] rounded-[23px] p-[6px] inline-flex gap-[6px]">
          {activeTabDimension && (
            <motion.div
              className="absolute bg-[#28292F] rounded-[16px] shadow-[0px_4px_10px_2px_rgba(0,0,0,0.5)]"
              initial={false}
              animate={{
                x: activeTabDimension.left,
                width: activeTabDimension.width
              }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 30
              }}
              style={{
                height: 'calc(100% - 12px)',
                top: 6,
                left: 0
              }}
            />
          )}
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              ref={(el) => { tabRefs.current[index] = el; }}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-[24px] py-[10px] text-[18px] font-medium transition-colors duration-300 rounded-[16px] z-10 ${
                activeTab === tab.id 
                  ? 'text-white' 
                  : 'text-[#A3ADB2]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[#363C43] text-[#969696] leading-[25px] text-[20px] whitespace-pre-line overflow-y-auto px-[5px]">
        {content[activeTab]}
      </div>
    </div>
  );
}
