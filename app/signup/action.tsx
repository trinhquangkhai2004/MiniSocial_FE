'use server' // Đánh dấu đây là code chỉ chạy trên Server

import axios from 'axios'

export async function signupAction(prevState: any, formData: FormData) {
    const email = formData.get('email')
    const username = formData.get('username')
    const password = formData.get('password')

    if (typeof email !== 'string' || typeof username !== 'string' || typeof password !== 'string') {
        return { error: 'Dữ liệu không hợp lệ' }
    }

    try {
        const res = await axios.post(`${process.env.BE_URL}/signup/`, { email, username, password })
        if (res.status === 201) {
            return { success: 'Đăng ký thành công!' }
        } else {
            return { error: 'Đăng ký thất bại!' }
        }
    } catch (error: any) {
        if (error.response?.data?.error) {
            return { error: error.response.data.error }
        }
        
        if (error.response?.status === 400) {
             return { error: 'Yêu cầu không hợp lệ!' }
        }

        return { error: 'Lỗi không xác định!' }
    }
}