/* eslint-disable @typescript-eslint/no-explicit-any */
"use server"

import jwt, { JwtPayload } from 'jsonwebtoken';
import { setCookie } from './cookieUtils';


// safe for token secret use on the next server it does not set to the browser:
const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY as string;


const getTokenRemainingSeconds = (token: string): number => {
    if (!token) return 0;

    try {

        

        const tokenData = JWT_SECRET_KEY ? jwt.verify(token, JWT_SECRET_KEY) as JwtPayload : jwt.decode(token) as JwtPayload;

        if (!tokenData) { return 0 }

        if (tokenData && !tokenData.exp) {
            return 0
        }



        const remainingSeconds = (tokenData.exp as number) - Math.floor(Date.now() / 1000);

        return remainingSeconds > 0 ? remainingSeconds : 0;

    } catch (error: any) {
        console.log(error);
        return 0
    }
}



export  const setTokenInCookies = async(
    name: string,
    token: string
) => {

const maxAge =getTokenRemainingSeconds(token)

await setCookie(name,token,maxAge)

}