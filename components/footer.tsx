import { ArrowUp } from 'lucide-react'
export default function Footer() {
  return (
    <footer className="wrap flex justify-between items-center">
      <span>© 2026 Sunitha Sahaya Serin</span>
      <a href="#home">
        Back to top <ArrowUp size={16} />
      </a>
    </footer>
  )
}
