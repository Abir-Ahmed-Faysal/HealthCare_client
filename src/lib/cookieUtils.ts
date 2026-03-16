"use server"
import { cookies } from "next/headers";



// server side cookie fetch due to cookies() is not automatically available in server side

export const setCookie = async (
    name: string,
    value: string,
    maxAgeInSec: number
) => {

    const cookieStore = await cookies();

    cookieStore.set(name, value, {
        maxAge: maxAgeInSec,
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        path: "/",

    })
}


export const getCookie = async (name: string) => {

    const cookieStore = await cookies();
    const cookie = cookieStore.get(name);
    return cookie

}


export const deleteCookie = async (name: string) => {
    const cookieStore = await cookies();
    cookieStore.delete(name)
}