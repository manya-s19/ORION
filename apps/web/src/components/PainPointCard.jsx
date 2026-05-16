
import React from 'react';
import { motion } from 'framer-motion';

function PainPointCard({ number, text, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="bg-card border border-border rounded-xl p-6 hover:border-accent/50 transition-all duration-300"
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
            <span className="text-2xl font-bold text-accent">{number}</span>
          </div>
        </div>
        <p className="text-card-foreground/90 leading-relaxed">{text}</p>
      </div>
    </motion.div>
  );
}

export default PainPointCard;
