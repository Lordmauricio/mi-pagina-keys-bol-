import React, { useState, useEffect, useRef } from 'react';
import { Product } from '../types';
import { WHATSAPP_NUMBER } from '../constants';

interface ProductCardProps {
    product: Product;
    accentColor: 'cyan' | 'purple' | 'pink' | 'green';
    index: number;
}

const colorMap = {
    cyan: {
        border: 'border-cyan-500/50',
        hoverBorder: 'hover:border-cyan-400',
        shadow: 'hover:shadow-[0_0_25px_rgba(0,255,255,0.4)]',
        button: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 hover:bg-cyan-500/40 hover:text-cyan-200'
    },
    purple: {
        border: 'border-purple-500/50',
        hoverBorder: 'hover:border-purple-400',
        shadow: 'hover:shadow-[0_0_25px_rgba(192,132,252,0.4)]',
        button: 'bg-purple-500/20 text-purple-300 border-purple-500/50 hover:bg-purple-500/40 hover:text-purple-200'
    },
    pink: {
        border: 'border-pink-500/50',
        hoverBorder: 'hover:border-pink-400',
        shadow: 'hover:shadow-[0_0_25px_rgba(244,114,182,0.4)]',
        button: 'bg-pink-500/20 text-pink-300 border-pink-500/50 hover:bg-pink-500/40 hover:text-pink-200'
    },
    green: {
        border: 'border-green-500/50',
        hoverBorder: 'hover:border-green-400',
        shadow: 'hover:shadow-[0_0_25px_rgba(74,222,128,0.4)]',
        button: 'bg-green-500/20 text-green-300 border-green-500/50 hover:bg-green-500/40 hover:text-green-200'
    }
};

const ProductCard: React.FC<ProductCardProps> = ({ product, accentColor, index }) => {
    const colors = colorMap[accentColor];
    const [isVisible, setIsVisible] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            {
                root: null,
                rootMargin: '0px',
                threshold: 0.1 
            }
        );

        const currentRef = cardRef.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, []);

    const handleBuyClick = () => {
        const message = `Hola, estoy interesado en comprar el producto: ${product.name}.`;
        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    };

    return (
        <div 
            ref={cardRef}
            className={`
                relative overflow-hidden
                bg-gray-900/50 border ${colors.border} ${colors.hoverBorder} ${colors.shadow} 
                rounded-lg p-6 flex flex-col 
                transition-all duration-700 ease-out 
                transform hover:-translate-y-1 hover:scale-[1.02]
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
            `}
            style={{ transitionDelay: `${index * 100}ms` }}
        >
            {product.bestseller && (
                <div className="absolute top-2 right-[-30px] bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs font-bold px-8 py-1 transform rotate-45 shadow-lg">
                    MÁS VENDIDO
                </div>
            )}
            <div className="flex items-center mb-4">
                {product.icon}
                <h3 className="ml-4 text-xl font-bold font-orbitron">{product.name}</h3>
            </div>
            <p className="text-gray-400 flex-grow mb-4">{product.description}</p>
            <div className="flex justify-between items-center mt-auto">
                <span className="text-2xl font-bold font-orbitron text-white">{product.price}</span>
                <button 
                    className={`border px-4 py-2 rounded-md font-semibold transition-colors duration-300 ${colors.button}`}
                    onClick={handleBuyClick}
                >
                    Comprar
                </button>
            </div>
        </div>
    );
};

export default ProductCard;