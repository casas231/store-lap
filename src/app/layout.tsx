import 'bootstrap/dist/css/bootstrap.min.css';
import BootstrapClient from '@/components/common/BootstrapClient';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="vi">
            <body>
                <Header />
                <main>{children}<BootstrapClient /></main>
                <Footer />
            </body>
        </html>
    )
}