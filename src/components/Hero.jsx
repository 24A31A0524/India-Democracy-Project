import React from 'react';
import { motion } from 'framer-motion';
import { Vote, Users, ShieldCheck, Globe, ArrowRight } from 'lucide-react';

const Hero = ({ onStart }) => {
  const stats = [
    { icon: <Users size={40} className="text-orange-500" />, label: "900M+", sub: "Eligible Voters" },
    { icon: <ShieldCheck size={40} className="text-green-500" />, label: "1M+", sub: "Polling Stations" },
    { icon: <Globe size={40} className="text-blue-500" />, label: "543", sub: "Constituencies" },
  ];

  return (
    <div className="fade-in">
      {/* Welcome Header */}
      <div className="mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-6xl font-bold mb-6 tracking-tight">
            Understanding <span className="gradient-text">Indian Democracy</span>
          </h1>
          <p className="text-xl text-text-muted max-w-2xl leading-relaxed">
            Welcome to the most comprehensive guide to the Indian electoral process. 
            Learn about how the world's largest democracy functions through interactive 
            modules and real-time simulations.
          </p>
        </motion.div>
      </div>

      {/* Bento Grid Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card flex items-center gap-6 p-8"
          >
            <div className="p-4 rounded-2xl bg-white/5 border border-glass-border">
              {stat.icon}
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">{stat.label}</div>
              <div className="text-sm text-text-muted uppercase tracking-widest font-bold">{stat.sub}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Featured Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card p-10 bg-gradient-to-br from-primary/10 via-transparent to-transparent border-primary/20 flex flex-col md:flex-row items-center justify-between gap-10"
      >
        <div className="max-w-lg">
          <h2 className="text-3xl font-bold mb-4">Start Your Learning Journey</h2>
          <p className="text-text-muted mb-8">
            Begin with the 10-step election process timeline to understand how a 
            representative is chosen for the Lok Sabha.
          </p>
          <button 
            onClick={onStart}
            className="btn-primary group"
          >
            Launch Election Module
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        <div className="relative">
          <div className="w-64 h-64 bg-primary/20 rounded-full blur-[80px] absolute -top-10 -left-10"></div>
          <div className="w-56 h-56 bg-primary/30 rounded-3xl rotate-12 border border-primary/50 flex items-center justify-center backdrop-blur-3xl">
            <Vote size={100} className="text-primary" />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
