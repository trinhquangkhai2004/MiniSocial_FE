"use client" // Đánh dấu đây là code chỉ chạy trên Client
// import Button from "@/components/Button";
import Input from "@/components/Input";
import { use, useActionState } from "react";
import { loginAction } from "./action";
import styles from "./login.module.css";


export default function Login() {
    const [state, formAction, isPending] = useActionState(loginAction, null)

    return (
        <div style={{ maxWidth: '400px', margin: '100px auto', fontFamily: 'sans-serif' }}>
            <form action={formAction} className={styles.form}>
                <h1 className={styles.title}>Đăng nhập</h1>
                <Input name="username" type="text" placeholder="username" required className={styles.input} />
                <Input name="password" type="password" placeholder="Mật khẩu" required className={styles.input} />

                {state?.error && <p style={{ color: 'red' }}>{state.error}</p>}

                <button
                    type="submit" disabled={isPending} style={{ padding: '10px', cursor: 'pointer' }} className={styles.button}
                >
                    {isPending ? 'Đang xử lý...' : 'Đăng nhập'}
                </button>
                <p className="text-black">Bạn không có tài khoản? <a href="/signup" className="text-blue-500">Đăng ký</a></p>
            </form>
        </div>
    );
}