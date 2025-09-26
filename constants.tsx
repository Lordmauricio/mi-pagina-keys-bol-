import React from 'react';
import { Product, ProductCategory } from './types';

export const WHATSAPP_NUMBER = '59160757252';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

const StreamingIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
);

const AIIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
);

const EditorIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" />
    </svg>
);

const CourseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path d="M12 14l9-5-9-5-9 5 9 5z" />
        <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222 4 2.222V20M1 12l5.373 2.986M17.627 15L23 12M12 21v-7.5" />
    </svg>
);

export const PRODUCTS: Product[] = [
    // Streaming
    { id: 1, name: 'Netflix Premium', category: ProductCategory.Streaming, price: '35 Bs/mes', description: 'Disfruta de tus series y películas favoritas.', icon: <StreamingIcon /> },
    { id: 2, name: 'Spotify Premium', category: ProductCategory.Streaming, price: '25 Bs/mes', description: 'Música sin anuncios y descargas ilimitadas.', icon: <StreamingIcon /> },
    { id: 3, name: 'YouTube Premium', category: ProductCategory.Streaming, price: '30 Bs/mes', description: 'Videos sin interrupciones y YouTube Music.', icon: <StreamingIcon /> },
    
    // IA
    { id: 4, name: 'ChatGPT Plus', category: ProductCategory.IA, price: '35 Bs/mes', description: '1 Dispositivo. Acceso prioritario a GPT-4.', icon: <AIIcon /> },
    { id: 5, name: 'ChatGPT Plus Duo', category: ProductCategory.IA, price: '60 Bs/mes', description: '2 Dispositivos + 1 mes de Canva Pro de regalo.', icon: <AIIcon /> },
    { id: 6, name: 'Gemini Pro', category: ProductCategory.IA, price: '35 Bs/mes', description: 'Activado en tu correo personal.', icon: <AIIcon /> },
    { id: 7, name: 'Gemini Pro Anual', category: ProductCategory.IA, price: '200 Bs/año', description: 'Un año completo de acceso al modelo Pro.', icon: <AIIcon />, bestseller: true },
    { id: 8, name: 'Perplexity AI', category: ProductCategory.IA, price: '35 Bs/mes', description: 'Motor de respuestas conversacional avanzado.', icon: <AIIcon /> },

    // Editores
    { id: 9, name: 'Canva Pro Edu+ (1 Mes)', category: ProductCategory.Editores, price: '15 Bs', description: 'Acceso por 1 mes. Diseño gráfico simplificado.', icon: <EditorIcon /> },
    { id: 10, name: 'Canva Pro Edu+ (6 Meses)', category: ProductCategory.Editores, price: '25 Bs', description: 'Acceso por 6 meses. La mejor relación calidad-precio.', icon: <EditorIcon /> },
    { id: 11, name: 'Canva Pro Edu+ (Anual)', category: ProductCategory.Editores, price: '35 Bs', description: 'Acceso anual completo. ¡Oferta imperdible!', icon: <EditorIcon /> },
    { id: 12, name: 'CapCut Pro', category: ProductCategory.Editores, price: '35 Bs', description: 'Cuenta completa. Licencia no renovable.', icon: <EditorIcon /> },
    { id: 13, name: 'PicsArt Gold', category: ProductCategory.Editores, price: '25 Bs', description: 'Acceso a herramientas de edición premium.', icon: <EditorIcon /> },

    // Cursos
    { id: 14, name: 'Monetización de TikTok', category: ProductCategory.Cursos, price: '50 Bs', description: 'Aprende los secretos para crecer y monetizar.', icon: <CourseIcon /> },
    { id: 15, name: 'Monetización de Facebook', category: ProductCategory.Cursos, price: '50 Bs', description: 'Estrategias para monetizar tu contenido.', icon: <CourseIcon /> },
    { id: 16, name: 'Monetización de YouTube', category: ProductCategory.Cursos, price: '50 Bs', description: 'Convierte tu canal en una fuente de ingresos.', icon: <CourseIcon /> },
    { id: 17, name: 'Monetización de RRSS', category: ProductCategory.Cursos, price: '100 Bs', description: 'Curso integral de monetización en redes sociales.', icon: <CourseIcon /> },
    { id: 18, name: 'Intro al Mundo Cripto', category: ProductCategory.Cursos, price: '50 Bs', description: 'Conceptos de criptomonedas y tarjetas virtuales.', icon: <CourseIcon /> },
    { id: 19, name: 'Compras de Licencias Pro', category: ProductCategory.Cursos, price: '250 Bs', description: 'Aprende a encontrar y comprar licencias más baratas.', icon: <CourseIcon /> },
];


export const NAV_LINKS = [
    { name: 'Servicios', href: '#products' },
    { name: 'Cursos', href: '#cursos' },
    { name: 'Asistente AI', href: '#ai-assistant' },
    { name: 'Noticias', href: '#' },
    { name: 'Clientes', href: '#' },
    { name: 'Contacto', href: `${WHATSAPP_URL}?text=${encodeURIComponent('Hola, tengo una consulta sobre sus servicios.')}` }
];