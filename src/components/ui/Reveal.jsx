import { motion } from 'framer-motion'
import { fadeUp, viewport } from './motion'

/**
 * Scroll-reveal wrapper. Defaults to a fade-up.
 * Pass `variants` to override, `as` to change the element, and any motion props.
 */
export default function Reveal({
  children,
  variants = fadeUp,
  as = 'div',
  amount = 0.25,
  once = false,
  className,
  style,
  ...rest
}) {
  const MotionTag = motion[as] || motion.div
  return (
    <MotionTag
      className={className}
      style={style}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ ...viewport, once, amount }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
