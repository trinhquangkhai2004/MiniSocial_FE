"use client" // Đánh dấu đây là code chỉ chạy trên Client
// import Button from "@/components/Button";
import Input from "@/components/Input";
import { use, useActionState, useState } from "react";
import { signupAction } from "./action";
import styles from "../login/login.module.css";

function PasswordConfirmError(password: string, confirmPassword: string) {
    if (password === '' || confirmPassword === '') {
        return false; // Chưa nhập đủ, chưa cần báo lỗi
    }
    if (password !== confirmPassword) {
        return true;
    }
    return false;
}
export default function Login() {
    const [state, formAction, isPending] = useActionState(signupAction, null)
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [passwordError, setPasswordError] = useState(Boolean(false))
    const [showNotification, setShowNotification] = useState(false)
    return (
        <div style={{ maxWidth: '400px', margin: '100px auto', fontFamily: 'sans-serif' }}>
            <form action={formAction} className={styles.form}
                onSubmit={(e) => {
                    if (passwordError) {
                        e.preventDefault();
                        alert('Mật khẩu xác nhận không khớp!')
                    }
                    else {
                        setShowNotification(true)
                    }
                }}>
                <h1 className={styles.title}>Đăng ký</h1>
                <Input name="username" type="text" placeholder="username" required className={styles.input}
                    onClick={() => { setShowNotification(false) }} />

                <Input name="password" type="password" placeholder="Mật khẩu" required className={styles.input}
                    onChange={(e) => setPassword(e.target.value)} />

                <Input name="password-confirm" type="password" placeholder="Xác nhận mật khẩu" required className={styles.input}
                    onChange={(e) => {
                        setConfirmPassword(e.target.value)
                        setPasswordError(PasswordConfirmError(password, e.target.value))
                    }} />

                {passwordError && <p style={{ color: 'red' }}>Mật khẩu xác nhận không khớp!</p>}
                {(state?.error && showNotification && !isPending) && <p style={{ color: 'red' }}>{state.error}</p>}
                {(state?.success && showNotification && !isPending) && <p style={{ color: 'green' }}>{state.success}<a href="/login" className="text-blue-500"> Đăng nhập</a></p>}

                <button
                    type="submit" disabled={isPending} style={{ padding: '10px', cursor: 'pointer' }} className={styles.button}
                >
                    {isPending ? 'Đang xử lý...' : 'Đăng ký'}
                </button>
                <p className="text-black">Bạn đã có tài khoản? <a href="/login" className="text-blue-500">Đăng nhập</a></p>
            </form>
        </div>
    );
}