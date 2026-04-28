import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FLASHCARDS } from '../data/ElectionData';
import { RotateCw, Info } from 'lucide-react';

const Flashcard = ({ card }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="perspective-1000 cursor-pointer h-72 w-full"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="relative w-full h-full preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        {/* Front */}
        <div className="absolute inset-0 backface-hidden glass-card flex flex-col items-center justify-center text-center p-8 border-glass-border">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
            <Info size={48} />
          </div>
          <h3 className="text-3xl font-bold tracking-tight mb-4">{card.term}</h3>
          <div className="flex items-center gap-2 text-text-muted text-xs uppercase tracking-widest font-bold">
            <RotateCw size={12} />
            Click to learn
          </div>
        </div>

        {/* Back */}
        <div 
          className="absolute inset-0 backface-hidden glass-card flex items-center justify-center text-center p-8 border-primary/30 bg-primary/5"
          style={{ transform: 'rotateY(180deg)' }}
        >
          <div>
            <p className="text-lg leading-relaxed font-medium">{card.definition}</p>
            <div className="mt-6 pt-4 border-t border-primary/20 text-xs text-primary/60 uppercase font-bold">
              Key Concept
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Flashcards = () => {
  return (
    <div className="fade-in">
      <div className="mb-12">
        <h2 className="text-4xl font-bold mb-4">Election Flashcards</h2>
        <p className="text-text-muted text-lg">Quickly grasp the essential terms of Indian democracy.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {FLASHCARDS.map((card, index) => (
          <Flashcard key={index} card={card} />
        ))}
      </div>
    </div>
  );
};

export default Flashcards;
