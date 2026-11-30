export type Province = {
    code: string;
    name: string;
};

export type Commune = {
    code: string;
    name: string;
}

export type ProvincesResponse = {
    provinces: Province[];
};

export type CommuneResponse = {
    communes: Commune[];
};