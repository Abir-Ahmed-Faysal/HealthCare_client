"use server"
/* eslint-disable @typescript-eslint/no-explicit-any */
import { httpClient } from "@/lib/axios/httpClient";
import { setTokenInCookies } from "@/lib/tokenUtils";
import { ApiErrorResponse } from "@/Types/api.types";
import { ILoginResponse } from "@/Types/auth.Types";
import { ILoginPayload, loginZodSchema } from "@/zod/auth.validation";
import { redirect } from "next/navigation";


export const loginAction = async (payload: ILoginPayload): Promise<ILoginResponse | ApiErrorResponse> => {
    const parsedPayload = loginZodSchema.safeParse(payload)

    if (!parsedPayload.success) {
        const firstError = parsedPayload.error.issues[0].message || "invalid input"
        return {
            success: false,
            message: firstError
        }
    }
    try {

        const { data: response } = await httpClient.post<ILoginResponse>('/auth/login', parsedPayload.data)
        // set all token to the cookie for server client side
        const { token, accessToken, refreshToken} = response.data


        await setTokenInCookies('better-auth.session_token', token)
        await setTokenInCookies('accessToken', accessToken)
        await setTokenInCookies('refreshToken', refreshToken)

        


       redirect('/dashboard')


    } catch (error: any) {
        console.log(error);
        return {
            success: false,
            message: `login failed ${error?.message}`
        }
    }
}