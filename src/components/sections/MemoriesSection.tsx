'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { RELATIONSHIP_DATA } from '@/data/constants';

const MemoriesSection = () => {
  const [selectedMemory, setSelectedMemory] = useState<typeof RELATIONSHIP_DATA.memories[0] | null>(null);

  return (
    <motion.section
      className="min-h-screen py-20 px-8 bg-gradient-to-br from-lavender-50 via-pink-50 to-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          className="text-6xl font-great-vibes text-center text-pink-600 mb-4"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Our Beautiful Memories
        </motion.h2>

        <motion.p
          className="text-2xl text-center text-pink-500 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          📸
        </motion.p>

        {/* Premium Photo Gallery - Smaller Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 max-w-5xl mx-auto">
          {RELATIONSHIP_DATA.memories.map((memory, index) => (
            <motion.div
              key={memory.id}
              className="memory-card-small group cursor-pointer relative"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.6, type: "spring" }}
              whileHover={{
                scale: 1.08,
                y: -8,
                zIndex: 10,
                transition: { duration: 0.3 }
              }}
              onClick={() => setSelectedMemory(memory)}
            >
              {/* Small Polaroid-style photo container */}
              <div className="bg-white p-2 rounded-lg shadow-md hover:shadow-xl transition-all duration-300">
                {/* Photo - Much Smaller */}
                <div className="aspect-square bg-gradient-to-br from-pink-50 to-lavender-50 rounded-md overflow-hidden mb-2 relative">
                  <img 
                    src={memory.image} 
                    alt={memory.caption}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    onError={(e) => {
                      console.log(`Failed to load image: ${memory.image}`);
                      const target = e.target as HTMLElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        parent.innerHTML = '<div class="w-full h-full flex items-center justify-center text-2xl text-pink-300">📷</div>';
                      }
                    }}
                  />
                  {/* Subtle overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                {/* Caption area - Smaller Text */}
                <div className="text-center">
                  <p className="text-charcoal-600 font-cormorant font-medium text-xs tracking-wide mb-1">
                    {memory.date}
                  </p>
                  <p className="text-charcoal-700 font-great-vibes text-sm leading-tight">
                    {memory.caption}
                  </p>
                  <div className="text-pink-400 text-xs mt-1">💕</div>
                </div>
              </div>

              {/* Smaller decorative tape effect */}
              <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-8 h-3 bg-yellow-100 opacity-60 rounded-sm rotate-12 shadow-sm" 
                   style={{ background: 'linear-gradient(45deg, rgba(255,248,220,0.8), rgba(255,245,157,0.8))' }}>
              </div>
            </motion.div>
          ))}
        </div>

      {/* Modal for selected memory - Smaller Size */}
      {selectedMemory && (
        <motion.div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSelectedMemory(null)}
        >
          <motion.div
            className="bg-white rounded-2xl p-4 max-w-xs w-full"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-square bg-gradient-to-br from-pink-100 to-lavender-100 rounded-xl mb-3 overflow-hidden max-w-48 mx-auto">
              <img 
                src={selectedMemory.image} 
                alt={selectedMemory.caption}
                className="w-full h-full object-cover"
                onError={(e) => {
                  console.log(`Failed to load modal image: ${selectedMemory.image}`);
                  const target = e.target as HTMLElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = '<div class="w-full h-full flex items-center justify-center text-4xl">📷</div>';
                  }
                }}
              />
            </div>
            
            <h3 className="text-lg font-great-vibes text-pink-600 text-center mb-1">
              {selectedMemory.caption}
            </h3>
            <p className="text-pink-500 text-center font-cormorant text-sm">
              {selectedMemory.date}
            </p>
            
            <button
              onClick={() => setSelectedMemory(null)}
              className="mt-3 w-full py-2 bg-gradient-to-r from-pink-400 to-lavender-400 text-white rounded-full font-cormorant hover:shadow-lg transition-all text-sm"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
      </div>
    </motion.section>
  );
};

export default MemoriesSection;