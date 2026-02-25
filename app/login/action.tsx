'use server' // Đánh dấu đây là code chỉ chạy trên Server

import { redirect } from 'next/navigation'
import axios from 'axios'

export async function loginAction(prevState: any, formData: FormData) {
    const email = formData.get('email')
    const password = formData.get('password')

    if (typeof email !== 'string' || typeof password !== 'string') {
        return { error: 'Dữ liệu không hợp lệ' }
    }

    try {
        // Gửi đi `email` và password
        const res = await axios.post(`${process.env.BE_URL}/login/`, { email, password })
        
        if (res.status === 200 && res.data.token) {
            const token = res.data.token
        } else {
            return { error: 'Đăng nhập thất bại!' }
        }
    } catch (error: any) {
        if (error.response?.data?.error) {
            return { error: error.response.data.error }
        }
        if (error.response?.status === 401) {
            return { error: 'Sai thông tin đăng nhập!' }
        }
        return { error: 'Không kết nối được đến máy chủ!' }
    }
    redirect('/')
}