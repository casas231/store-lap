"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppContext } from "@/context/appContext";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const { user, isAuth, loading } = useAppContext();
    const router = useRouter();

    const isAdmin = isAuth && user?.role === "Admin";

    useEffect(() => {
        if (loading) return;
        if (!isAuth) router.replace("/login");
        else if (!isAdmin) router.replace("/account");
    }, [loading, isAuth, isAdmin, router]);

    if (loading || !isAdmin) return null;

    return children;
}