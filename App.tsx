import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductSection from './components/ProductSection';
import Footer from './components/Footer';
import AiAssistant from './components/AiAssistant';
import NeonBackground from './components/NeonBackground';
import { PRODUCTS } from './constants';
import { ProductCategory } from './types';

const FeatureCard: React.FC<{ icon: JSX.Element; title: string; description: string; }> = ({ icon, title, description }) => (
    <div className="bg-gray-900 bg-opacity-50 border border-green-400/30 p-6 rounded-lg text-center backdrop-blur-sm transform hover:-translate-y-2 transition-transform duration-300">
        <div className="flex justify-center mb-4">{icon}</div>
        <h3 className="text-xl font-bold font-orbitron text-green-400 mb-2">{title}</h3>
        <p className="text-gray-400">{description}</p>
    </div>
);

const App: React.FC = () => {
    const [isAiAssistantOpen, setIsAiAssistantOpen] = useState(false);
    const productsStreaming = PRODUCTS.filter(p => p.category === ProductCategory.Streaming);
    const productsIA = PRODUCTS.filter(p => p.category === ProductCategory.IA);
    const productsEditores = PRODUCTS.filter(p => p.category === ProductCategory.Editores);
    const productsCursos = PRODUCTS.filter(p => p.category === ProductCategory.Cursos);

    return (
        <div className="bg-black min-h-screen text-white relative">
            <NeonBackground />
            <Header onOpenAiAssistant={() => setIsAiAssistantOpen(true)} />
            <main>
                <Hero />

                <section id="products" className="py-20 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto">
                        <h2 className="text-4xl font-extrabold text-center font-orbitron mb-2">NUESTROS SERVICIOS</h2>
                        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">Explora nuestro catálogo de licencias digitales y encuentra la herramienta perfecta para ti.</p>

                        <ProductSection title="Streaming" products={productsStreaming} accentColor="cyan" />
                        <ProductSection title="Inteligencia Artificial" products={productsIA} accentColor="purple" />
                        <ProductSection title="Editores" products={productsEditores} accentColor="pink" />
                        <ProductSection id="cursos" title="Cursos Online" products={productsCursos} accentColor="green" />
                    </div>
                </section>

                <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/50">
                    <div className="max-w-7xl mx-auto">
                        <h2 className="text-4xl font-extrabold text-center font-orbitron mb-12">¿POR QUÉ ELEGIRNOS?</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <FeatureCard 
                                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
                                title="Entrega Inmediata"
                                description="Recibe tus licencias al instante después de la compra. Sin esperas, sin complicaciones."
                            />
                            <FeatureCard 
                                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>}
                                title="Soporte 24/7"
                                description="Nuestro equipo de soporte está disponible a toda hora para ayudarte con cualquier consulta."
                            />
                            <FeatureCard 
                                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>}
                                title="Precios Competitivos"
                                description="Ofrecemos los mejores precios del mercado para que accedas a las mejores herramientas sin gastar de más."
                            />
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
            <AiAssistant 
                isOpen={isAiAssistantOpen} 
                onClose={() => setIsAiAssistantOpen(false)}
                products={PRODUCTS}
            />
        </div>
    );
};

export default App;