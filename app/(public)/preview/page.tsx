// preview page for newly created UI components

import Skeleton from "@/components/Skeleton"
import SkeletonCard from "@/components/Skeleton/SkeletonCard"
import Avatar from "@/components/Avatar"

export default function PreviewPage() {
  return (
    <div className="page-content">
      <h2>Preview</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "2rem",
        marginTop: "2rem"
      }}>
        {/* Full skeleton card pattern */}
        <div style={{ padding: "1.5rem", background: "var(--color-light)", borderRadius: "0.5rem" }}>
          <h3 style={{ marginBottom: "1rem", fontSize: "1rem" }}>Skeleton Card</h3>
          <SkeletonCard />
        </div>

        {/* Individual skeleton variants */}
        <div style={{ padding: "1.5rem", background: "var(--color-light)", borderRadius: "0.5rem" }}>
          <h3 style={{ marginBottom: "1rem", fontSize: "1rem" }}>Skeleton Variants</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div>
              <p style={{ fontSize: "0.875rem", marginBottom: "0.5rem", color: "var(--color-body)" }}>Circle</p>
              <Skeleton variant="circle" width={80} height={80} />
            </div>
            <div>
              <p style={{ fontSize: "0.875rem", marginBottom: "0.5rem", color: "var(--color-body)" }}>Rectangle</p>
              <Skeleton variant="rect" height={100} />
            </div>
            <div>
              <p style={{ fontSize: "0.875rem", marginBottom: "0.5rem", color: "var(--color-body)" }}>Text Lines</p>
              <Skeleton width="100%" />
              <Skeleton width="80%" />
              <Skeleton width="60%" />
            </div>
          </div>
        </div>

        {/* Avatar component */}
        <div style={{ padding: "1.5rem", background: "var(--color-light)", borderRadius: "0.5rem" }}>
          <h3 style={{ marginBottom: "1rem", fontSize: "1rem" }}>Avatar</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div>
              <p style={{ fontSize: "0.875rem", marginBottom: "0.5rem", color: "var(--color-body)" }}>Single Name</p>
              <Avatar name="Alice" />
            </div>
            <div>
              <p style={{ fontSize: "0.875rem", marginBottom: "0.5rem", color: "var(--color-body)" }}>PascalCase (2 letters)</p>
              <Avatar name="JohnDoe" />
            </div>
            <div>
              <p style={{ fontSize: "0.875rem", marginBottom: "0.5rem", color: "var(--color-body)" }}>Space-separated name (1 letter)</p>
              <Avatar name="John Doe" />
            </div>
            <div>
              <p style={{ fontSize: "0.875rem", marginBottom: "0.5rem", color: "var(--color-body)" }}>Custom Size (80px)</p>
              <Avatar name="AliceBob" size={80} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
