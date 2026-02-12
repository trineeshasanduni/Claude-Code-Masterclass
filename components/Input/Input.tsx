import styles from "./Input.module.css"

interface InputProps {
  type: "text" | "email"
  id: string
  label: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
  required?: boolean
  autoComplete?: string
}

export default function Input({
  type,
  id,
  label,
  value,
  onChange,
  placeholder,
  required,
  autoComplete,
}: InputProps) {
  return (
    <div className={styles.wrapper}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <input
        type={type}
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        autoComplete={autoComplete}
        className={styles.input}
      />
    </div>
  )
}
