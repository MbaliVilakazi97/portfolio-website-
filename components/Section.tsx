
import React, { useEffect, useRef } from 'react';

const Section: React.FC<{
  id: string;
  setActiveSection: (id: string) => void;
  children: React.ReactNode;
  className?: string;
  threshold?: number;
}> = ({ id, setActiveSection, children, className = "min-h-[60vh] py-20 md:py-32", threshold = 0.5 }) => {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setActiveSection(id);
                }
            },
            { threshold }
        );

        const currentRef = ref.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, [id, setActiveSection, threshold]);

    return (
        <section id={id} ref={ref} className={className}>
            {children}
        </section>
    );
};

export default Section;
