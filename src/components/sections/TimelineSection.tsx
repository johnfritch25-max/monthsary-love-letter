'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { RELATIONSHIP_DATA } from '@/data/constants';

const TimelineSection = () => {
  const [expandedMilestone, setExpandedMilestone] = useState<number | null>(null);

  const toggleMilestone = (id: number) => {
    setExpandedMilestone(expandedMilestone === id ? null : id);
  };

  return (
    <motion.section
      className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden py-20 px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 text-4xl opacity-20 animate-pulse">💕</div>
        <div className="absolute top-40 right-20 text-3xl opacity-15 animate-pulse timeline-delay-1">✨</div>
        <div className="absolute bottom-32 left-20 text-3xl opacity-20 animate-pulse timeline-delay-2">🌸</div>
        <div className="absolute bottom-20 right-10 text-4xl opacity-15 animate-pulse timeline-delay-3">💖</div>
      </div>

      <div className="max-w-5xl mx-auto w-full relative z-10">
        {/* Section Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          <h2 className="font-great-vibes text-7xl md:text-8xl text-charcoal-700 mb-4">
            Our Journey Together
          </h2>
          <p className="font-cormorant text-xl text-charcoal-500 italic">
            Every milestone, every moment, every memory ♡
          </p>
        </motion.div>

        {/* Premium Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Elegant timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-transparent via-charcoal-500 to-transparent opacity-30" />

          {/* Milestones */}
          {RELATIONSHIP_DATA.timeline.map((milestone, index) => (
            <motion.div
              key={milestone.id}
              className="relative mb-20"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.15, duration: 0.8 }}
            >
              <div
                className={`flex items-start ${
                  index % 2 === 0 ? 'justify-start' : 'justify-end'
                }`}
              >
                <motion.div
                  className={`w-full max-w-md ${
                    index % 2 === 0 ? 'pr-12 text-right' : 'pl-12 text-left'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <div
                    className="premium-timeline-card cursor-pointer group"
                    onClick={() => toggleMilestone(milestone.id)}
                  >
                    {/* Card Header */}
                    <div className={`flex items-center mb-4 ${index % 2 === 0 ? 'flex-row-reverse' : 'flex-row'}`}>
                      <motion.div 
                        className="text-5xl mr-4 ml-4 group-hover:scale-110 transition-transform duration-300"
                        whileHover={{ rotate: [0, -10, 10, 0] }}
                        transition={{ duration: 0.5 }}
                      >
                        {milestone.icon}
                      </motion.div>
                      <h3 className="font-great-vibes text-3xl md:text-4xl text-charcoal-700 group-hover:text-charcoal-800 transition-colors">
                        {milestone.title}
                      </h3>
                    </div>

                    {/* Expandable Content */}
                    <motion.div
                      initial={false}
                      animate={{
                        height: expandedMilestone === milestone.id ? 'auto' : 0,
                        opacity: expandedMilestone === milestone.id ? 1 : 0,
                      }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="py-4 border-t border-charcoal-500 border-opacity-20">
                        <p className="font-cormorant text-lg leading-relaxed text-charcoal-500 mb-4">
                          {milestone.description}
                        </p>
                        <p className="font-cormorant text-base text-charcoal-500 italic opacity-80">
                          {milestone.date}
                        </p>
                      </div>
                    </motion.div>

                    {/* Expand Indicator */}
                    {expandedMilestone !== milestone.id && (
                      <motion.div 
                        className="flex items-center justify-center mt-4 opacity-60 group-hover:opacity-80 transition-opacity"
                        animate={{ y: [0, 5, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <p className="font-cormorant text-sm text-charcoal-500 mr-2">
                          Discover our story
                        </p>
                        <span className="text-charcoal-500">♡</span>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              </div>

              {/* Timeline Node */}
              <motion.div
                className="absolute left-1/2 top-6 transform -translate-x-1/2 z-20"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.7 + index * 0.15, duration: 0.5 }}
              >
                <div className="timeline-node">
                  <div className="timeline-node-inner">
                    <span className="text-xs">{milestone.icon}</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom ornament */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <div className="font-great-vibes text-4xl text-charcoal-500 opacity-60">
            ∞
          </div>
          <p className="font-cormorant text-sm text-charcoal-500 mt-2 italic">
            Our story continues...
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default TimelineSection;