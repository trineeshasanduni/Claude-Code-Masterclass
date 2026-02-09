import Skeleton from "./Skeleton"

/**
 * Example skeleton loading component matching the provided design pattern
 * Shows a circular avatar with text lines, followed by content lines
 */
export default function SkeletonCard() {
  return (
    <div>
      {/* Avatar and title section */}
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
        <Skeleton variant="circle" width={120} height={120} />
        <div style={{ flex: 1 }}>
          <Skeleton width="60%" height="1.25rem" />
          <Skeleton width="40%" height="1rem" />
        </div>
      </div>

      {/* Content lines */}
      <Skeleton width="100%" height="1.5rem" />
      <Skeleton width="100%" height="1.5rem" />
      <Skeleton width="70%" height="1.5rem" />
    </div>
  )
}
