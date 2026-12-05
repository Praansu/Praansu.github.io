import { useRef, useState, useEffect } from "react";
import { useSpring, motion } from "framer-motion";

export function Magnetic({ children }) {
  const ref = useRef(null);
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const springX = useSpring(x, { stiffness: 400, damping: 30 });
  const springY = useSpring(y, { stiffness: 400, damping: 30 });

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const mx = e.clientX - rect.left - rect.width / 2;
    const my = e.clientY - rect.top - rect.height / 2;
    const dist = Math.hypot(mx, my);
    if (dist > 60) { setX(0); setY(0); return; }
    setX(mx * 0.35);
    setY(my * 0.35);
  };
  const handleLeave = () => { setX(0); setY(0); };

  useEffect(() => {
    const el = ref.current;
    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);
    return () => { el.removeEventListener("mousemove", handleMove); el.removeEventListener("mouseleave", handleLeave); };
  }, []);

  return (
    <motion.div
      ref={ref}
      style={{ transform: `translate(${springX}px, ${springY}px)` }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
}
