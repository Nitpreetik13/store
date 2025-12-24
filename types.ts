export interface Billboard {
    id: string;
    label: string;
    imageUrl: string;
}

export interface Category {
    id: string;
    name: string;
    billboard: Billboard;
}

export interface Duration {
    id: string;
    name: string;
    value?: string;
}

export interface Age {
    id: string;
    name: string;
    value?: string;
}

export interface Destination {
    id: string;
    name: string;
    value?: string;
}

export interface Product {
    id: string;
    category: Category;
    name: string;
    price: string;
    isFeatured: boolean;
    size?: Size;
    duration?: Duration;
    age?: Age;
    destination?: Destination;
    color?: Color;
    images: Image[]
}

export interface Image {
    id: string;
    url: string;
}

export interface Size {
    id: string;
    name: string;
    value: string;
}
export interface Color {
    id: string;
    name: string;
    value: string;
}