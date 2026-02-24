"use client";
import { InputHTMLAttributes } from "react";
import Button from "./Button";

function Input(props: InputHTMLAttributes<HTMLInputElement>) {
    return (
        <input
            {...props}
            className={`border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${props.className}`}
        />
    );
}


export default Input;