'use server' // Đánh dấu đây là code chỉ chạy trên Server

import { redirect } from 'next/navigation'
import axios from 'axios'

export async function signupAction(prevState: any, formData: FormData) {
    const username = formData.get('username')
    const password = formData.get('password')

    if (typeof username !== 'string' || typeof password !== 'string') {
        return { error: 'Dữ liệu không hợp lệ' }
    }

    try {
        const res = await axios.post(`${process.env.BE_URL}/signup/`, { username, password })
        if (res.status === 201) {
            return { success: 'Đăng ký thành công!' }
        } else {
            return { error: 'Đăng ký thất bại!' }
        }
    } catch (error: any) {
        if (error.response?.status === 400) {
            return { error: 'Tên người dùng đã tồn tại!' }
        }

        if (error.response?.data?.message) {
            return { error: error.response.data.message }
        }
        return { error: 'Lỗi không xác định!' }
    }
}