import React from 'react';
import { Product } from '../types';
import ProductCard from './ProductCard';

interface ProductSectionProps {
    id?: string;
    title: string;
    products: Product[];
    accentColor: 'cyan' | 'purple' | 'pink' | 'green';
}

const colorMap = {
    cyan: 'text-cyan-400',
    purple: 'text-purple-400',
    pink: 'text-pink-400',
    green: 'text-green-400',
};

const ProductSection: React.FC<ProductSectionProps> = ({ id, title, products, accentColor }) => {
    return (
        <div id={id} className="mb-16 scroll-mt-20">
            <h3 className={`text-3xl font-bold font-orbitron mb-8 ${colorMap[accentColor]}`}>{title}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map((product, index) => (
                    <ProductCard key={product.id} product={product} accentColor={accentColor} index={index} />
                ))}
            </div>
        </div>
    );
};

export default ProductSection;