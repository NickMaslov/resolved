import { useSession } from '../lib/auth-client'
import Navbar from '../components/Navbar'

export default function HomePage() {
  const { data: session } = useSession()

  return (
    <>
      <Navbar />
      <main className="home-main">
        <h1>Welcome back, {session?.user?.name?.split(' ')[0]}!</h1>
        <p>Your helpdesk dashboard is ready.</p>
      </main>
    </>
  )
}
