export interface Specs {
    cpu: string,
    ram: string,
    storage: string,
    gpu: string,
    screen: string,
    weight: string,
    battery: string,
    os: string,
};

export const specs: Record<number, Specs> = {
    1: {
        cpu: "Apple A18 Pro",
        ram: "8GB",
        storage: "512 GB SSD",
        gpu: "Hãng không công bố",
        screen: "13 inch Liquid Retina (2408 x 1506)",
        weight: "1.2 kg",
        battery: "36.5 Wh",
        os: "macOS"
    },
    2: {
        cpu: "Intel Core 5 320 (Up to 4.6 GHz, 6 nhân 6 luồng, NPU 16 TOPS)",
        ram: "8GB DDR5 5600 MHz",
        storage: "512 GB SSD M.2 NVMe PCIe 4.0",
        gpu: "Intel Graphics",
        screen: "15.3 inch WUXGA (1920 x 1200) 60Hz",
        weight: "1.6 kg",
        battery: "50 Wh",
        os: "Windows 11 Home SL"
    }
}