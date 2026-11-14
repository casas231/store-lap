import { useState } from "react";

export function usePasswordInput() {
    const [showPassword, setShowPassword] = useState(false);

    const togglePassword = () => {
        setShowPassword((prev) => !prev);
    };

    return {
        showPassword,
        togglePassword,
        inputType: showPassword ? "text" : "password",
    };
}
