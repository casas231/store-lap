"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { User } from "@/types/user";

interface IAppContext {
    user: User | null;
    setUser: (u: User | null) => void;
    isAuth: boolean;
    setIsAuth: (v: boolean) => void;
    loading: boolean;
    setLoading: (v: boolean) => void;
    cartQuantity: number;
    setCartQuantity: (q: number) => void;
}

type IProps = {
    children: React.ReactNode;
};

const AppContext = createContext<IAppContext | null>(null);

export const AppWrapper = (props: IProps) => {
    const [user, setUser] = useState<User | null>(null);
    const [isAuth, setIsAuth] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(true);
    const [cartQuantity, setCartQuantity] = useState<number>(0);

    useEffect(() => {
        const fetchUserAccount = async () => {
            try {
                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/auth/user`,
                    {
                        cache: "no-store",
                        credentials: "include",
                        method: "GET",
                    },
                );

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

    useEffect(() => {
        try {
            const raw = localStorage.getItem("cartItem");
            if (raw) {
                const parsed = JSON.parse(raw);
                setCartQuantity(parsed.data?.length ?? 0);
            }
        } catch (error) {
            console.log(error);
            setCartQuantity(0);
        }
    }, []);

    return (
        <AppContext.Provider
            value={{
                user,
                setUser,
                isAuth,
                setIsAuth,
                loading,
                setLoading,
                cartQuantity,
                setCartQuantity,
            }}
        >
            {props.children}
        </AppContext.Provider>
    );
};

//eslint-disable-next-line
export const useAppContext = () => {
    const currentAppContext = useContext(AppContext);

    if (!currentAppContext) {
        throw new Error("useAppContext has to be used within <AppContext.Provider>");
    }

    return currentAppContext;
};
