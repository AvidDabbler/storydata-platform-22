import React, { useEffect, useRef } from "react";

interface InViewTriggerProps {
  onEnter: () => void;
}

const InViewTrigger: React.FC<InViewTriggerProps> = ({ onEnter }) => {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          onEnter();
        }
      },
      { threshold: 0.5 } // Fires when 50% of the element is visible
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [onEnter]);

  return <div ref={ref}></div>;
};

export default InViewTrigger;
