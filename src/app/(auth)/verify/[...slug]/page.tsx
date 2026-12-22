"use client";
import { BadgeCheck, ShieldAlert } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

const VerifiedPage = () => {
    const params = useParams();
    const [userId, uniqueStr] = params.slug as string[];

    const [error, setError] = useState<string | null>(null);
    const [message, setMessage] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const hasFetched = useRef(false);

    useEffect(() => {
        if (hasFetched.current) return;
        hasFetched.current = true;
        const verifyEmail = async () => {
            try {
                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/auth/verify/${userId}/${uniqueStr}`,
                    {
                        credentials: "include",
                        method: "GET",
                        cache: "no-store",
                    },
                );
                const res = await response.json();
                if (res.error == "true") {
                    setError("true");
                    setMessage(res.message);
                } else {
                    setError("false");
                    setMessage(res.message);
                }
            } catch (error) {
                setError("true");
                setMessage("Đã xảy ra lỗi trong quá trình xác thực email.");
                console.log(error);
            } finally {
                setLoading(false);
            }
        };
        verifyEmail();
    }, [userId, uniqueStr]);
    return (
        <div>
            {loading ? (
                <div className="w-100 vh-100 d-flex align-items-center justify-content-center">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">Đang tải...</span>
                    </div>
                </div>
            ) : error == "true" ? (
                <div className="vh-100 d-flex flex-column align-items-center justify-content-center">
                    <ShieldAlert width={70} height={70} />
                    <div className="fs-5">{message}</div>
                    <Link
                        href="/"
                        className="bg-secondary text-white px-3 py-1 rounded mt-3 text-decoration-none"
                    >
                        Trở về trang chủ
                    </Link>
                </div>
            ) : (
                <div className="vh-100 d-flex flex-column align-items-center justify-content-center">
                    <BadgeCheck width={70} height={70} />
                    <div className="fs-5">{message}</div>
                    <Link
                        href="/"
                        className="bg-secondary text-white px-3 py-1 rounded mt-3 text-decoration-none"
                    >
                        Back to Homepage
                    </Link>
                </div>
            )}
        </div>
    );
};

export default VerifiedPage;
