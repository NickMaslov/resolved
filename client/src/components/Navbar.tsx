import { useNavigate } from 'react-router-dom'
import { signOut, useSession } from '../lib/auth-client'

export default function Navbar() {
  const { data: session } = useSession()
  const navigate = useNavigate()

  async function handleSignOut() {
    await signOut()
    navigate('/login', { replace: true })
  }

  return (
    <nav className="navbar">
      <span className="navbar-brand">Helpdesk</span>
      {session?.user && (
        <div className="navbar-user">
          <span className="navbar-name">{session.user.name}</span>
          <button onClick={handleSignOut} className="navbar-signout">
            Sign out
          </button>
        </div>
      )}
    </nav>
  )
}
