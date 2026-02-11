import styles from "./Avatar.module.css"

interface AvatarProps {
  name: string
  size?: number
}

export default function Avatar({ name, size = 48 }: AvatarProps) {
  const getInitials = (name: string): string => {
    if (!name) return ""

    // If name contains spaces, it's not PascalCase - just return first letter
    if (name.includes(" ")) {
      return name.charAt(0).toUpperCase()
    }

    // Find all uppercase letters in the name
    const uppercaseLetters = name.match(/[A-Z]/g)

    // If we have 2+ uppercase letters (PascalCase), use first 2
    if (uppercaseLetters && uppercaseLetters.length >= 2) {
      return uppercaseLetters.slice(0, 2).join("")
    }

    // Otherwise, just use the first character (uppercased)
    return name.charAt(0).toUpperCase()
  }

  const initials = getInitials(name)

  return (
    <div
      className={styles.avatar}
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      {initials}
    </div>
  )
}
