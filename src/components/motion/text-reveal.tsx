'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

interface TextRevealProps {
  text: string;
  className?: string;
  wordClassName?: string;
}

export function TextReveal({ text, className, wordClassName }: TextRevealProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.9', 'start 0.35'],
  });

  const words = text.split(' ');

  if (prefersReducedMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span ref={containerRef} className={className}>
      {words.map((word, index) => (
        <RevealWord
          key={`${word}-${index}`}
          word={word}
          progress={scrollYProgress}
          index={index}
          totalWords={words.length}
          className={wordClassName}
        />
      ))}
    </span>
  );
}

function RevealWord({
  word,
  progress,
  index,
  totalWords,
  className,
}: {
  word: string;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
  index: number;
  totalWords: number;
  className?: string;
}) {
  const start = index / totalWords;
  const end = (index + 1) / totalWords;
  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <motion.span
      className={className}
      style={{
        opacity,
        display: 'inline-block',
        marginRight: '0.28em',
        willChange: 'opacity',
      }}
    >
      {word}
    </motion.span>
  );
}
