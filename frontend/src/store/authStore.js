import { create } from "zustand"
import { api } from "../lib/axios.js"
import { devtools } from 'zustand/middleware'
import zukeeper from "zukeeper"
import { socketConnection } from "../lib/socket.js"
export const useAuthStore = create(devtools((set, get) => ({
    authUser: null,
    loading: false,
    error: null,
    activeUsers: [],
    fetchAuthUser: async () => {
        set({ loading: true })
        try {
            const res = await api.get("/auth/checkAuth")
            console.log("fetchUser executed", res.data)
            set({ authUser: res.data.user })
        } catch (error) {
            console.log("Error in FetchAuthUser", error)
            // set({error:error.message})
        }
        set({ loading: false })
    },
    login: async (data) => {
        set({ loading: true })
        try {
            const res = await api.post("/auth/login", data)
            socketConnection()
            set({ authUser: res.data.user })
        } catch (error) {
            set({ error: error.message })
        }
        set({ loading: false })
    },
    logout: async () => {
        set({ loading: true })
        try {
            await api.get("/auth/logout")
            set({ authUser: null })
        } catch (error) {
            set({ error: error })
        }
        set({ loading: false })
    },
    setActiveUsers: (data) => {
        const users = get().activeUsers;

        const isExists = users.some(user => user.name === data.name);

        if (!isExists) {
            set({ activeUsers: [...users, data] });
        } else {
            set({
                activeUsers: users.map(user => {
                    if (user.name === data.name) {
                        return data;
                    }
                    return user;
                })
            });
        }
    }

}),
    {
        name: "Socket_game", enabled :true
    }))
