'use server' // Đánh dấu đây là code chỉ chạy trên Server

import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'

export async function loginAction(prevState: any, formData: FormData) {
    const email = formData.get('email')
    const password = formData.get('password')

    // Giả lập kiểm tra Database
    if (email === "admin@gmail.com" && password === "123456") {
        // Thiết lập Session/Cookie bảo mật
        (await cookies()).set('session_id', 'user_token_abc_123', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
        })

        redirect('/') // Chuyển hướng sau khi login thành công
    } else {
        return { error: "Sai email hoặc mật khẩu!" }
    }
}