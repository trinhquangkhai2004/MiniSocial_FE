"use client";
function Button({ children, onClick, className }: { children: React.ReactNode; onClick: () => void, className?: string | undefined }) {
    return (
        <button
            onClick={onClick}
            className={`"px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors duration-300"+ ${className || ''}`}
        >
            {children}
        </button>
    );
}

// ít dùng
// Button.defaultProps = {
//   class: "px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors duration-300"
// }

export default Button;