export interface Specs {
    cpu: string;
    ram: string;
    storage: string;
    gpu: string;
    screen: string;
    weight: string;
    battery: string;
    os: string;
}

export const specs: Record<number, Specs> = {
    1: {
        cpu: "Apple A18 Pro",
        ram: "8 GB",
        storage: "512 GB SSD",
        gpu: "Hãng không công bố",
        screen: "13 inch Liquid Retina (2408 x 1506)",
        weight: "1.2 kg",
        battery: "36.5 Wh",
        os: "macOS",
    },
    2: {
        cpu: "Intel Core 5 320 (Up to 4.6 GHz, 6 nhân 6 luồng, NPU 16 TOPS)",
        ram: "8 GB DDR5 5600 MHz",
        storage: "512 GB SSD M.2 NVMe PCIe 4.0",
        gpu: "Intel Graphics",
        screen: "15.3 inch WUXGA (1920 x 1200) 60Hz",
        weight: "1.6 kg",
        battery: "50 Wh",
        os: "Windows 11 Home SL",
    },
    3: {
        cpu: "Intel Core i5 13420H (Up to 4.6 GHz, 8 nhân 12 luồng)",
        ram: "16 GB DDR4 3200 MHz",
        storage: "512 GB M.2 2280 PCIe 4.0/3.0 x4",
        gpu: "NVIDIA GeForce RTX 3050 4 GB",
        screen: "15.6 inch Full HD (1920 x 1080) 144Hz",
        weight: "2.1 kg",
        battery: "53 Wh",
        os: "Windows 11 Pro",
    },
    4: {
        cpu: "Intel Core 5 120U (Up to 5.0 GHz, 10 nhân 12 luồng)",
        ram: "16 GB DDR4 3200 MHz",
        storage: "512 GB SSD M.2 NVMe PCIe",
        gpu: "Intel UHD Graphics",
        screen: "15.6 inch Full HD (1920 x 1080) 60Hz",
        weight: "1.6 kg",
        battery: "53 Wh",
        os: "Windows 11 Home SL",
    },
    5: {
        cpu: "Intel Core 7 240H (Up to 5.2 GHz, 10 nhân 16 luồng, NPU 440 TOPS)",
        ram: "16 GB DDR4 3200 MHz",
        storage: "512 GB SSD M.2 PCIe",
        gpu: "NVIDIA GeForce RTX 5050 8 GB",
        screen: "15.6 inch Full HD (1920 x 1080) 180Hz",
        weight: "2.1 kg",
        battery: "76 Wh",
        os: "Windows 11 Home SL",
    },
    6: {
        cpu: "Intel Core i5 13420HX (Up to 4.6 GHz, 10 nhân 16 luồng)",
        ram: "16 GB DDR5 4800 MHz",
        storage: "512 GB SSD NVMe PCIe 4.0",
        gpu: "NVIDIA GeForce RTX 3050 6 GB",
        screen: "15.6 inch Full HD (1920 x 1080) 144Hz",
        weight: "2.38 kg",
        battery: "60 Wh",
        os: "Windows 11 Home SL",
    },
    7: {
        cpu: "Intel Core 5 120U (Up to 5.0 GHz, 10 nhân 12 luồng)",
        ram: "16 GB DDR4 3200 MHz",
        storage: "512 GB SSD PCIe M.2 (2280)",
        gpu: "Intel UHD Graphics",
        screen: "14 inch Full HD (1920 x 1080) 60Hz",
        weight: "1.402 kg",
        battery: "41.04 Wh",
        os: "Windows 11 Home SL",
    },
    8: {
        cpu: "Apple M5",
        ram: "16 GB",
        storage: "512 GB SSD",
        gpu: "Hãng không công bố",
        screen: "13.6 inch Liquid Retina (2560 x 1664)",
        weight: "1.23 kg",
        battery: "53.8 Wh",
        os: "macOS",
    },
    9: {
        cpu: "AMD Ryzen AI 7 445 (Up to 4.6 GHz, 6 nhân 12 luồng, NPU 50 TOPS)",
        ram: "32 GB LPDDR5X 7500 MHz",
        storage: "1 TB SSD M.2 NVMe PCIe 4.0",
        gpu: "AMD Radeon 840M",
        screen: "14 inch WUXGA (1920 x 1200) OLED 60Hz",
        weight: "1.2 kg",
        battery: "75 Wh",
        os: "Windows 11 Home SL",
    },
    10: {
        cpu: "Intel Core i5 1334U (Up to 4.6 GHz, 10 nhân 12 luồng)",
        ram: "32 GB DDR5 4400 MHz",
        storage: "512 GB SSD M.2 NVMe PCIe",
        gpu: "Intel UHD Graphics",
        screen: "15.6 inch Full HD (1920 x 1080) 120Hz",
        weight: "1.65 kg",
        battery: "41 Wh",
        os: "Windows 11 Home",
    },
};
