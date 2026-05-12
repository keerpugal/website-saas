import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface StyledCardProps {
  title?: React.ReactNode;
  subtitle?: string;
  content?: string;
  footer?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

export default function StyledCard({ title, subtitle, content, footer, className, children }: StyledCardProps) {
  return (
    <div className={cn("group relative text-white font-sans inline-block", className)}>
      {/* Circle decoration (container::before) */}
      <div className="pointer-events-none absolute right-[7%] top-[30%] h-24 w-24 rounded-full bg-[#fa70dc4c] blur-xl transition-all duration-500 group-hover:bg-[#fa70dc6c]" />
      
      {/* Line decoration (container::after) */}
      <div className="pointer-events-none absolute right-[5%] top-[8%] h-12 border-l border-white/30" />

      <motion.div
        className="flex h-[15.875em] w-[11.875em] flex-col justify-between rounded-[0.7rem] border border-[#b49fb038] bg-[#72226b13] p-4 backdrop-blur-[20px] transition-all duration-300 ease-in-out hover:border-white/45 hover:shadow-[0_0_20px_1px_#ffbb763f]"
      >
        {children || (
          <>
            <div className="text-[2rem] font-medium leading-tight tracking-[0.1em]">{title}</div>
            <div>
              <strong className="mb-2 block font-medium">{subtitle}</strong>
              <p className="m-0 text-[0.9em] font-light tracking-[0.1em] text-gray-400">{content}</p>
              <div className="mt-2">
                {footer}
              </div>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}
