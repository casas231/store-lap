export type Province = {
    code: number;
    name: string;
};

export type Commune = {
    code: number;
    name: string;
}

export type ProvinceWithWards = Province & {
    wards: Commune[];
};