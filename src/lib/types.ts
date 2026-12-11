export type AppResult = {
    doc_id: string;
    nama: string;
    sumber: 'Play Store' | 'App Store';
    kategori: string;
    rating: number | null;
    installs: string | null;
    harga: number;
    gratis: boolean;
    icon_url: string;
    store_url: string;
    cuplikan: string;
    skor: number;
};

export type SearchResponse = {
    query: string;
    total: number;
    hal: number;
    ukuran: number;
    versi_korpus: string;
    waktu_ms: number;
    hasil: AppResult[];
};