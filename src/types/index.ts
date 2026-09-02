export interface Food {
    id: string;
    category_id: string;
    name: string;
    description: string | null;
    price: number;
    image_url: string | null;
    is_available: boolean;
    allergens: string[] | null;
    created_at: string;
}

export interface Category {
    id: string;
    name: string;
    image_url: string | null;
    sort_order: number;
    created_at: string;
}
export interface CartItem {
    foodId: string;
    name: string;
    unitPrice: number;
    quantity: number;
    imageUrl: string | null;
}