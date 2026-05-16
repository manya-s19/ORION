
import React from 'react';
import { motion } from 'framer-motion';

function SolutionCard({ title, description, icon: Icon, delay = 0, reverse = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: reverse ? 20 : -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-center ${reverse ? 'md:grid-flow-dense' : ''}`}
    >
      <div className={reverse ? 'md:col-start-2' : ''}>
        <div className="bg-gradient-to-br from-accent/20 to-secondary/20 rounded-2xl p-8 border border-accent/30">
          <Icon className="w-16 h-16 text-accent mb-4" />
          <h3 className="text-2xl font-bold mb-3">{title}</h3>
          <p className="text-foreground/80 leading-relaxed">{description}</p>
        </div>
      </div>
      <div className={reverse ? 'md:col-start-1 md:row-start-1' : ''}>
        <div className="aspect-video bg-muted rounded-xl border border-border flex items-center justify-center">
          <Icon className="w-24 h-24 text-muted-foreground/30" />
        </div>
      </div>
    </motion.div>
  );
}

export default SolutionCard;
