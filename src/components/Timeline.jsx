import React from 'react';
import { motion } from 'framer-motion';
import { ELECTION_PROCESS } from '../data/ElectionData';
import { CheckCircle } from 'lucide-react';

const Timeline = () => {
  return (
    <div className="fade-in">
      <div className="mb-12">
        <h2 className="text-4xl font-bold mb-4">Election Process</h2>
        <p className="text-text-muted text-lg">Follow the 10 critical stages of the Indian electoral journey.</p>
      </div>

      <div className="space-y-6">
        {ELECTION_PROCESS.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex gap-6 group"
          >
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center font-bold text-primary group-hover:bg-primary group-hover:text-white transition-all">
                {index + 1}
              </div>
              {index !== ELECTION_PROCESS.length - 1 && (
                <div className="w-px h-full bg-glass-border my-2"></div>
              )}
            </div>

            <div className="flex-1 pb-10">
              <div className="glass-card">
                <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                  {step.title}
                  {index === 0 && <span className="text-[10px] bg-primary/20 text-primary px-2 py-0.5 rounded-full uppercase">Current Stage</span>}
                </h3>
                <p className="text-text-muted mb-4">{step.description}</p>
                <div className="p-4 bg-black/20 rounded-xl border border-glass-border text-sm flex items-start gap-3">
                  <CheckCircle size={16} className="text-secondary mt-1 flex-shrink-0" />
                  <p>{step.details}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
