// this page should be used only as a splash page to decide where a user should be navigated to
// when logged in --> to /heists
// when not logged in --> to /login

import { Clock8 } from "lucide-react"

export default function Home() {
  return (
    <div className="center-content">
      <div className="page-content">
        <h1>
          P<Clock8 className="logo" strokeWidth={2.75} />cket Heist
        </h1>
        <div>Plan the heist. Execute the mission.</div>
        <p style={{ marginTop: "2rem", lineHeight: "1.6", maxWidth: "500px", textAlign: "center" }}>
          Welcome to Pocket Heist, the ultimate task management app for workplace rebels. Organize your missions, assign heists to teammates, and track progress with a dash of espionage-themed fun. Whether you're planning quick wins or elaborate office operations, Pocket Heist keeps your team coordinated and entertained.
        </p>
      </div>
    </div>
  )
}
