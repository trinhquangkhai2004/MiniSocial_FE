"use client" // Đánh dấu đây là code chỉ chạy trên Client
import Input from "@/components/Input";
import { useActionState, useState } from "react";
import { signupAction } from "./action";
import styles from "../login/login.module.css";

export default function Signup() {
    const [state, formAction, isPending] = useActionState(signupAction, null)
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [passwordError, setPasswordError] = useState(false)
    const [showNotification, setShowNotification] = useState(false)

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newPassword = e.target.value;
        setPassword(newPassword);
        if (confirmPassword) {
            setPasswordError(newPassword !== confirmPassword);
        }
    };

    const handleConfirmPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newConfirmPassword = e.target.value;
        setConfirmPassword(newConfirmPassword);
        if (password) {
            setPasswordError(password !== newConfirmPassword);
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '100px auto', fontFamily: 'sans-serif' }}>
            <form action={formAction} className={styles.form}
                onSubmit={(e) => {
                    if (passwordError || !password || !confirmPassword) {
                        e.preventDefault();
                        if (!password || !confirmPassword) {
                             alert('Vui lòng nhập đầy đủ mật khẩu!')
                        } else {
                             alert('Mật khẩu xác nhận không khớp!')
                        }
                    } else {
                        setShowNotification(true)
                    }
                }}>
                <h1 className={styles.title}>Đăng ký</h1>
                
                <Input 
                    name="email" 
                    type="email" 
                    placeholder="Email" 
                    required 
                    className={styles.input}
                    onClick={() => setShowNotification(false)} 
                />

                <Input 
                    name="username" 
                    type="text" 
                    placeholder="Tên người dùng" 
                    required 
                    className={styles.input}
                    onClick={() => setShowNotification(false)}
                />

                <Input 
                    name="password" 
                    type="password" 
                    placeholder="Mật khẩu" 
                    required 
                    className={styles.input}
                    onChange={handlePasswordChange}
                    onClick={() => setShowNotification(false)}
                />

                <Input 
                    name="confirmPassword" 
                    type="password" 
                    placeholder="Xác nhận mật khẩu" 
                    required 
                    className={styles.input}
                    onChange={handleConfirmPasswordChange}
                    onClick={() => setShowNotification(false)}
                />

                {passwordError && <p style={{ color: 'red' }}>Mật khẩu xác nhận không khớp!</p>}
                {(state?.error && showNotification && !isPending) && <p style={{ color: 'red' }}>{state.error}</p>}
                {(state?.success && showNotification && !isPending) && <p style={{ color: 'green' }}>{state.success} <a href="/login" className="text-blue-500">Đăng nhập ngay</a></p>}

                <button
                    type="submit" disabled={isPending || passwordError} style={{ padding: '10px', cursor: 'pointer' }} className={styles.button}
                >
                    {isPending ? 'Đang xử lý...' : 'Đăng ký'}
                </button>
                <p className="text-black">Bạn đã có tài khoản? <a href="/login" className="text-blue-500">Đăng nhập</a></p>
            </form>
        </div>
    );
}