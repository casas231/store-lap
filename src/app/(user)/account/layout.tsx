"use client";
import { useEffect } from "react";
import { useRouter } from "nextjs-toploader/app";
import { useAppContext } from "@/context/appContext";

export default function AccountLayout({ children }: { children: React.ReactNode }) {
    const { isAuth, loading } = useAppContext();
    const router = useRouter();

    useEffect(() => {
        if (loading) return;
        if (!isAuth) router.replace("/login");
    }, [loading, isAuth, router]);

    if (loading || !isAuth) return null;

    return children;
}