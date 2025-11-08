import Logout from '@/components/auth/logout'
import { useAuthStore } from '@/stores/useAuthStore'

export const ChatAppPage = () => {
  const user = useAuthStore((s) => s.user)
  return (
    <div>
      {user?.userName}
      <Logout /></div>
  )
}
