import { create } from "zustand"
import { toast } from "sonner"
import { authService } from "@/services/authService"
import type { AuthState } from "@/types/store"


export const useAuthStore = create<AuthState>((set, get) => ({
    accessToken: null,
    user: null,
    loading: false,

    clsState: () => {
        set({accessToken: null, user: null, loading: false})
    },
    setAccessToken: (accessToken) => {
        set({accessToken})
    },
    signUp: async (userName, password, email, firstName, lastName) => {
        try {
            set({loading: true})

            // Gọi APi
            await authService.signUp(userName, password, email, firstName, lastName);

            toast.success("Bạn sẽ được điều hướng sang trang đăng nhập")
        } catch (error) {
            console.error(error)
            toast.error("Đăng ký không thành công!")
        } finally {
            set({loading: false})
        }
    },
    signIn: async (userName, password) => {
        try {
            set({ loading: true })
            const { accessToken } = await authService.signIn(userName, password)
            get().setAccessToken( accessToken)
            
            await get().fetchMe()
            toast.success("Chào mừng bạn quay trở lại với Moji 🎉")
        } catch (error) {
            console.error(error)
            toast.error("Đăng nhập không thành công!")
        }finally {
            set({loading: false})
        }
    },
    signOut: async () => {
        try {
            get().clsState()
            await authService.signOut()
            toast.success("Đã đăng xuất thành công!")

        } catch (error) {
            console.error(error)
            toast.error("Đăng xuất không thành công Hãy thử lại.")
        }
        
    },
    fetchMe: async () => {
        try {
            set({ loading: true })
            const user = await authService.fetchMe()
            set({user: user})
        } catch (error) {
            console.error(error)
            set({user: null, accessToken: null})
            toast.error("Lấy dữ liệu người dùng không thành công. Hãy thử lại")
        } finally {
            set({loading: false})
        }
    },
    refresh: async () => {
        try {
            set({ loading: true })
            const { user, fetchMe, setAccessToken } = get()
            const accessToken = await authService.refresh()
            setAccessToken(accessToken)
            
            if (!user) {
                await fetchMe()
            }
        } catch (error) {
            console.error(error)
            toast.error("Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại")
            get().clsState();
        } finally {
            set({loading: false})
        }
    }
}))