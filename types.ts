export enum ProductCategory {
    Streaming = 'Streaming',
    IA = 'Inteligencia Artificial',
    Editores = 'Editores',
    Cursos = 'Cursos Online'
}

export interface Product {
    id: number;
    name: string;
    category: ProductCategory;
    price: string;
    description: string;
    icon: JSX.Element;
    bestseller?: boolean;
}
