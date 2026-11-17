"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { User } from "@/data/user";

interface IAppContext {
    user: User | null;
    setUser: (u: User | null) => void;
    isAuth: boolean;
    setIsAuth: (v: boolean) => void;
    loading: boolean;
    setLoading: (v: boolean) => void;
    logout: () => Promise<void>;
}

type IProps = {
    children: React.ReactNode;
};

const AppContext = createContext<IAppContext | null>(null);

export const AppWrapper = (props: IProps) => {
    const [user, setUser] = useState<User | null>(null);
    const [isAuth, setIsAuth] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(true);
    const router = useRouter();

    useEffect(() => {
        const fetchUserAccount = async () => {
            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/auth/user`, {
                    credentials: "include",
                    method: "GET",
                });

                const userData = await response.json();

                if (userData.status == "success") {
                    setUser(userData.data[0]);
                    setIsAuth(true);
                } else {
                    setUser(null);
                    setIsAuth(false);
                }
            } catch (error) {
                console.log(error);

                setUser(null);
                setIsAuth(false);
            } finally {
                setLoading(false);
            }
        };

        fetchUserAccount();
    }, []);

    const logout = async () => {
        try {
            await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/auth/logout`, {
                method: "POST",
                credentials: "include",
            });
        } catch (error) {
            console.log(error);
        } finally {
            setUser(null);
            setIsAuth(false);
            router.replace("/");
        }
    };

    return (
        <>
            {loading ? (
                <div className="w-100 vh-100 d-flex align-items-center justify-content-center">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : (
                <AppContext.Provider
                    value={{
                        user,
                        setUser,
                        isAuth,
                        setIsAuth,
                        loading,
                        setLoading,
                        logout,
                    }}
                >
                    {props.children}
                </AppContext.Provider>
            )}
        </>
    );
};

//eslint-disable-next-line
export const useAppContext = () => {
    const currentAppContext = useContext(AppContext);

    if (!currentAppContext) {
        throw new Error("useAppContext has to be used within <tAppContext.Provider>");
    }

    return currentAppContext;
};
