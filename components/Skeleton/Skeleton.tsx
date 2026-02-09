import styles from "./Skeleton.module.css"

interface SkeletonProps {
  variant?: "circle" | "rect" | "text"
  width?: string | number
  height?: string | number
  className?: string
}

export default function Skeleton({
  variant = "text",
  width,
  height,
  className = ""
}: SkeletonProps) {
  const style: React.CSSProperties = {
    width: width || (variant === "circle" ? "120px" : "100%"),
    height: height || (variant === "circle" ? "120px" : variant === "text" ? "1rem" : "auto"),
  }

  const variantClass = variant === "circle" ? styles.circle : variant === "rect" ? styles.rect : styles.text

  return (
    <div
      className={`${styles.skeleton} ${variantClass} ${className}`}
      style={style}
    />
  )
}