"use client"

import useAuthStore from "@/app/stores/useAuthStore";
import { ApiResponse } from "@/app/types/api-common";
import { useEffect, useRef } from "react";

// 최초 사용자가 접속했을 때 토큰이 있다면 데이터를 파싱해서 zustand에 담는다.
export default function AuthHydration() {

    const {setIsAuthenticated, setMember} = useAuthStore()
    const isFetched = useRef(false)
    
    useEffect(() => {
        if(isFetched.current) return;
        isFetched.current = true

        const checkAuth = async () => {
            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/me`, {
                    method: "GET",
                    credentials: "include"
                })

                if(response.ok){
                    const result: ApiResponse = await response.json();
                    setMember(result.data)
                    setIsAuthenticated(true)
                    return;
                }

                // accessToken 만료인 상태
                // 2차 시도
                if(response.status === 401){
                    
                    const refreshResponse = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/refresh`, {
                        method: "POST",
                        credentials: "include"
                    })

                    if(refreshResponse.ok){
                        const retryResponse = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/me`, {
                            method: "GET",
                            credentials: "include"
                        })

                        if(retryResponse.ok){
                            const retryResult: ApiResponse = await retryResponse.json()
                            setMember(retryResult.data)
                            setIsAuthenticated(true)
                            return;
                        }
                    }
                }

                setMember(null)
                setIsAuthenticated(false)

            } catch (error) {
                setMember(null)
                setIsAuthenticated(false)
            }
        }

        checkAuth()
    }, [setIsAuthenticated, setMember])


    return null;
}