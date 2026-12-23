import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import BootstrapClient from "@/components/common/BootstrapClient";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Metadata } from "next";
import { ToastContainer } from "react-toastify";
import { AppWrapper } from "@/context/appContext";
import { Suspense } from "react";
import NextTopLoader from "nextjs-toploader";
import Chat from "@/components/common/Chat";

export const metadata: Metadata = {
    title: "StoreLap - Cửa hàng Laptop",
    description: "Cửa hàng bán laptop chính hãng",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="vi" data-scroll-behavior="smooth">
            <body>
                <NextTopLoader color="#0d6efd" showSpinner={false} />

                <AppWrapper>
                    <Suspense fallback={null}>
                        <Header />
                    </Suspense>

                    <main className="container-lg">
                        {children}
                        <Chat />
                    </main>

                    <BootstrapClient />

                    <Footer />
                </AppWrapper>

                <ToastContainer position="top-right" autoClose={3000} />
            </body>
        </html>
    );
}
