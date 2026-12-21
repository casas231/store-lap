export type Customer = {
    id: number;
    fullName: string;
    phone: string;
    address: string;
    email: string;
    role: "Admin" | "User" | string;
};

export type CustomersResponse = {
    data: Customer[];
}
