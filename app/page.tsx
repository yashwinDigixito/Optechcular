"use client";

import LoginPage from "@/component/Login";
import DashboardPage from "@/component/dashboard/index";
import { Box } from "@mui/material";
import { useEffect, useState } from "react";

export default function Home() {
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const checkAuth = () => {
            const auth = localStorage.getItem('isLoggedIn');
            setIsLoggedIn(auth === 'true');
        };
        checkAuth();
        setIsLoading(false);
        window.addEventListener('authChange', checkAuth);
        return () => window.removeEventListener('authChange', checkAuth);
    }, []);

    const handleLoginSuccess = () => {
        setIsLoggedIn(true);
    };

    if (isLoading) {
        return null;
    }

    return (
        <Box>
            {isLoggedIn ? (
                <DashboardPage />
            ) : (
                <LoginPage onLoginSuccess={handleLoginSuccess} />
            )}
        </Box>
    );
}
