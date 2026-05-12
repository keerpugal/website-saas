import { motion } from 'motion/react';

export default function FloatingOrbs() {
  const orbs = [
    { size: 'w-64 h-64', color: 'bg-accent/20', top: '10%', left: '10%', duration: 20 },
    { size: 'w-96 h-96', color: 'bg-indigo-500/10', top: '40%', left: '70%', duration: 25 },
    { size: 'w-48 h-48', color: 'bg-purple-500/20', top: '70%', left: '20%', duration: 15 },
    { size: 'w-80 h-80', color: 'bg-fuchsia-500/10', top: '20%', left: '80%', duration: 22 },
  ];

  return (
    <div className="absolute inset-0 -z-5 overflow-hidden pointer-events-none">
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-[100px] ${orb.size} ${orb.color}`}
          initial={{ 
            x: Math.random() * 100 - 50, 
            y: Math.random() * 100 - 50,
            opacity: 0.3
          }}
          animate={{
            x: [0, Math.random() * 200 - 100, 0],
            y: [0, Math.random() * 200 - 100, 0],
            opacity: [0.3, 0.6, 0.3],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            top: orb.top,
            left: orb.left,
          }}
        />
      ))}
    </div>
  );
}
