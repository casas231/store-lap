import AccountOrderTabs from "@/components/account/AccountOrderTabs";

export default function Order() {
    return (
        <div className="order mx-3 my-3">
            <h3 className="mt-3">Đơn hàng của tôi</h3>

            <AccountOrderTabs />
        </div>
    );
}
