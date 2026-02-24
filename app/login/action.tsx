'use server' // Đánh dấu đây là code chỉ chạy trên Server

import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import axios from 'axios'

export async function loginAction(prevState: any, formData: FormData) {
    const username = formData.get('username')
    const password = formData.get('password')

    try {
        const res = await axios.post(`${process.env.BE_URL}/login/`, { username, password })
        if (res.status === 200) {
            const token = res.data.token
            // cookies().set('token', token)
            // (await cookies()).set('session_id', token, {
            //     httpOnly: true,
            //     secure: process.env.NODE_ENV === 'production',
            // })

        }
        else {
            return { error: 'Đăng nhập thất bại!' }
        }
    } catch (error: any) {
        if (error.response) {
            if (error.response.status === 400) {
                return { error: 'Sai thông tin đăng nhập!' }
            } else {
                return { error: 'Đăng nhập thất bại!' }
            }
        } else {
            return { error: 'Không kết nối được server!' }
        }

    }
    redirect('/')
}