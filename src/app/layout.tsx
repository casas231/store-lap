import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import BootstrapClient from "@/components/common/BootstrapClient";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Metadata } from "next";
import { ToastContainer } from "react-toastify";
import { AppWrapper } from "@/context/appContext";
import { Suspense } from "react";

export const metadata: Metadata = {
    title: "StoreLap",
    description: "Cửa hàng bán laptop, phụ kiện",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="vi" data-scroll-behavior="smooth">
            <body>
                <AppWrapper>
                    <Suspense fallback={null}>
                        <Header />
                    </Suspense>

                    <main className="container-lg">
                        {children}
                    </main>

                    <BootstrapClient />

                    <Footer />
                </AppWrapper>

                <ToastContainer position="top-right" autoClose={3000} />
            </body>
        </html>
    );
}
