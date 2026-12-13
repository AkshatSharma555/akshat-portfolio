import { motion, type HTMLMotionProps } from "framer-motion";
import { useStaticMotion } from "../../../hooks/useMotion";

// Unmount the animation driver when the illustration is offscreen or motion is paused.
export function Ambient({ animate, transition, initial, ...props }: HTMLMotionProps<"div">) {
  const still = useStaticMotion();
  return still
    ? <motion.div key="still" {...props} />
    : <motion.div key="moving" {...props} initial={initial} animate={animate} transition={transition} />;
}
