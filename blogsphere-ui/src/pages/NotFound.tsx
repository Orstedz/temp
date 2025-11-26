import type React from "react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/Button"

export const NotFound: React.FC = () => {
  return (
    <div className="h-screen bg-bg-primary flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-accent mb-4">404</h1>
        <p className="text-2xl text-text-primary mb-2">Page Not Found</p>
        <p className="text-text-secondary mb-8">The page you are looking for does not exist.</p>
        <Link to="/">
          <Button variant="primary">Go to Dashboard</Button>
        </Link>
      </div>
    </div>
  )
}
