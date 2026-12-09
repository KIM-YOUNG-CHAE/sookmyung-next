import { create } from "zustand";
import { combine, persist } from "zustand/middleware";
import { MemberDTO } from "../types/member"; "../types/member"

const useAuthStore = create(
    persist(
        combine(
            {
                member:null as MemberDTO | null,
                isAuthenticated: false as boolean
            },
            (set) => ({
                setMember: (member:MemberDTO | null) => set({member:member}),
                setIsAuthenticated: (status:boolean) => set({isAuthenticated:status}),
                resetAuth: () => set({ member: null, isAuthenticated: false }),
            })
        ), 
        {
            name:"auth-storage",
            partialize:(state) => ({
                isAuthenticated:state.isAuthenticated
            })    
        }
    )
)

export default useAuthStore;