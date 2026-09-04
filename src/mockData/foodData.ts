import { Category, Food } from "@/types";

export const MOCK_CATEGORIES: Category[] = [
    { id: 'cat-1', name: 'Appetizers', image_url: 'https://images.unsplash.com/photo-1692106914285-066e0a4d9eaf?q=80&w=874&auto=format', sort_order: 1, created_at: '2026-01-01T00:00:00Z' },
    { id: 'cat-2', name: 'Mains', image_url: 'https://images.unsplash.com/photo-1559847844-5315695dadae?q=80&w=858&auto=format', sort_order: 2, created_at: '2026-01-01T00:00:00Z' },
    { id: 'cat-3', name: 'Desserts', image_url: 'https://images.unsplash.com/photo-1593424718424-cf4d83f3def1?q=80&w=387&auto=format', sort_order: 3, created_at: '2026-01-01T00:00:00Z' },
    { id: 'cat-4', name: 'Drinks', image_url: 'https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?q=80&w=870&auto=format', sort_order: 4, created_at: '2026-01-01T00:00:00Z' },
    { id: 'cat-5', name: 'Salad', image_url: 'https://images.unsplash.com/photo-1607532941433-304659e8198a?q=80&w=778&auto=format', sort_order: 2, created_at: '2026-01-01T00:00:00Z' },
    { id: 'cat-6', name: 'Soup', image_url: 'https://images.unsplash.com/photo-1605311525808-ea0daef137b7?q=80&w=807&auto=format', sort_order: 1, created_at: '2026-01-01T00:00:00Z' },
];

export const MOCK_FOODS: Food[] = [
    {
        id: 'food-1',
        category_id: 'cat-1',
        name: 'Steamed Chicken Momo',
        description: 'Hand-crafted Nepali dumplings stuffed with spiced minced chicken, served with a zesty sesame-tomato chutney.',
        price: 350.00,
        image_url: 'https://images.unsplash.com/photo-1694923450868-b432a8ee52aa?q=80&w=386&auto=format&fit=crop',
        is_available: true,
        allergens: ['Gluten', 'Soy'],
        created_at: '2026-09-01T08:00:00Z'
    },
    {
        id: 'food-2',
        category_id: 'cat-1',
        name: 'Jhol Momo (Veg)',
        description: 'Steamed vegetable dumplings submerged in a pooling bowl of spicy, tangy, and cold sesame-peanut soup.',
        price: 320.00,
        image_url: 'https://images.unsplash.com/photo-1784550368264-0228aacbf50d?q=80&w=387&auto=format&fit=crop',
        is_available: true,
        allergens: ['Gluten', 'Peanuts', 'Sesame'],
        created_at: '2026-09-01T08:15:00Z'
    },
    {
        id: 'food-3',
        category_id: 'cat-1',
        name: 'Chicken Choila',
        description: 'Traditional Newari dish of grilled chicken marinated with roasted mustard oil, fenugreek, garlic, and hot spices.',
        price: 380.00,
        image_url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=387&auto=format&fit=crop',
        is_available: true,
        allergens: ['Mustard'],
        created_at: '2026-09-01T08:30:00Z'
    },
    {
        id: 'food-4',
        category_id: 'cat-1',
        name: 'Aloo Nimki Chat',
        description: 'Crisp savory crackers topped with spiced potatoes, chickpeas, yogurt, sweet tamarind, and spicy mint chutneys.',
        price: 220.00,
        image_url: 'https://images.unsplash.com/photo-1653850280260-aa3b9e00b230?q=80&w=387&auto=format&fit=crop',
        is_available: false,
        allergens: ['Gluten', 'Dairy'],
        created_at: '2026-09-01T08:45:00Z'
    },
    {
        id: 'food-5',
        category_id: 'cat-2',
        name: 'Thakali Mutton Khana Set',
        description: 'Authentic Thakali thali with aromatic basmati rice, slow-cooked mutton curry, black lentils (vans), leafy greens, and local pickles.',
        price: 650.00,
        image_url: 'https://images.unsplash.com/photo-1606843046080-45bf7a23c39f?q=80&w=387&auto=format&fit=crop',
        is_available: true,
        allergens: ['Dairy'],
        created_at: '2026-09-01T09:00:00Z'
    },
    {
        id: 'food-6',
        category_id: 'cat-2',
        name: 'Newari Samay Baji Set',
        description: 'Ceremonial Newari platter comprising beaten rice (baji), choila, black soybeans, potato salad, boiled egg, and bara.',
        price: 550.00,
        image_url: 'https://unsplash.com',
        is_available: true,
        allergens: ['Eggs', 'Mustard'],
        created_at: '2026-09-01T09:10:00Z'
    },
    {
        id: 'food-7',
        category_id: 'cat-2',
        name: 'Chicken Thukpa',
        description: 'Comforting Tibetan-style hot noodle soup loaded with shredded chicken, mixed seasonal vegetables, and a savory Himalayan broth.',
        price: 280.00,
        image_url: 'https://images.unsplash.com/photo-1716551028663-eb6435eca4b4?q=80&w=387&auto=format&fit=crop',
        is_available: true,
        allergens: ['Gluten', 'Soy'],
        created_at: '2026-09-01T09:20:00Z'
    },
    {
        id: 'food-8',
        category_id: 'cat-4',
        name: 'Sweet Mango Lassi',
        description: 'Chilled, smooth blend of fresh local mango pulp, thick curd, and sugar, served with a garnish of crushed pistachios.',
        price: 140.00,
        image_url: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?q=80&w=387&auto=format&fit=crop',
        is_available: true,
        allergens: ['Dairy', 'Nuts'],
        created_at: '2026-09-01T10:20:00Z'
    },
    {
        id: 'food-9',
        category_id: 'cat-4',
        name: 'Himalayan Masala Chiya',
        description: 'Strong black tea brewed traditionally with whole milk, crushed ginger, cardamom, cloves, and cinnamon.',
        price: 80.00,
        image_url: 'https://images.unsplash.com/photo-1630748662359-40a2105640c7?q=80&w=436&auto=format&fit=crop',
        is_available: true,
        allergens: ['Dairy'],
        created_at: '2026-09-01T10:30:00Z'
    },
    {
        id: 'food-10',
        category_id: 'cat-3',
        name: 'Chocolate Lava Cake',
        description: 'Rich chocolate cake with a molten center, served with vanilla ice cream.',
        price: 150.00,
        image_url: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=464&auto=format&fit=crop',
        is_available: true,
        allergens: ['Dairy'],
        created_at: '2026-09-01T10:30:00Z'
    },
    {
        id: 'food-11',
        category_id: 'cat-5',
        name: 'Mix Salad',
        description: 'Mixed fruits and vegetables salad',
        price: 200.00,
        image_url: 'https://images.unsplash.com/photo-1607532941433-304659e8198a?q=80&w=778&auto=format&fit=crop',
        is_available: true,
        allergens: ['Dairy'],
        created_at: '2026-09-01T10:30:00Z'
    },
    {
        id: 'food-12',
        category_id: 'cat-6',
        name: 'Noodles Soup',
        description: 'Noodles soup with chicken brooth, very delicious',
        price: 160.00,
        image_url: 'https://images.unsplash.com/photo-1605311525808-ea0daef137b7?q=80&w=807&auto=format&fit=crop',
        is_available: true,
        allergens: ['Gluten'],
        created_at: '2026-09-01T10:20:00Z'
    },
];