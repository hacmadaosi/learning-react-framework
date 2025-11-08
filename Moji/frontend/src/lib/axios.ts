import { useAuthStore } from "@/stores/useAuthStore"
import axios from "axios"

const api = axios.create(
    {baseURL: import.meta.env.MODE === "development" ? "http://localhost:3000/api" : "/api", withCredentials: true}
)
// gắn access token vào các request gửi đi
api.interceptors.request.use((config) => {
    const { accessToken } = useAuthStore.getState();
    if (accessToken)
        config.headers.Authorization = `Baser ${accessToken}`
    return config
})

// Tự động gọi refresh api khi access token hết hạn
api.interceptors.response.use((res) => res, async (error) => {
    const originalRequest = error.config;
    originalRequest._retryCount = originalRequest._retryCount || 0

    if (originalRequest.url.includes("auth/signin") || originalRequest.url.includes("auth/signup") || originalRequest.url.includes("auth/refresh"))
        return Promise.reject(error)

    
    if (error.response?.status === 403 && originalRequest._retryCount < 4) { 
        originalRequest._retryCount += 1
        try {
            const res = await api.post("/auth/refresh", { withCredentials: true })
            const newAccessToken = res.data.accessToken
            useAuthStore.getState().setAccessToken(newAccessToken)

            originalRequest.headers.Authorization = `Baser ${newAccessToken}`

            return api(originalRequest)
        } catch (refreshError) {
            useAuthStore.getState().clsState()
            return Promise.reject(refreshError)
        }
    }

    return Promise.reject(error)

})
export default api
