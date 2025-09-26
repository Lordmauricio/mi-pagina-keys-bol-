import React from 'react';

const Hero: React.FC = () => {
    return (
        <section className="relative h-screen flex items-center justify-center text-center px-4 sm:px-6 lg:px-8 overflow-hidden">
            <div className="absolute inset-0 z-0 grid-background"></div>
            <div className="absolute inset-0 bg-black opacity-60 z-10"></div>
            
            <style>{`
                .grid-background {
                    background-color: #000000;
                    background-image:
                        linear-gradient(rgba(0, 255, 255, 0.15) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(0, 255, 255, 0.15) 1px, transparent 1px);
                    background-size: 4rem 4rem;
                }
                .text-gradient {
                    background: linear-gradient(to right, #22d3ee, #ec4899);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
            `}</style>

            <div className="relative z-20 max-w-4xl mx-auto">
                <h1 className="text-5xl md:text-7xl font-extrabold font-orbitron tracking-tight mb-4 text-white">
                    Desbloquea tu Mundo
                    <br />
                    <span className="text-gradient">
                        Digital
                    </span>
                </h1>
                <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
                    Licencias originales para tus plataformas de streaming, IAs de vanguardia, editores profesionales y cursos online para potenciar tus habilidades.
                </p>
                <div className="mt-10">
                    <a
                        href="#products"
                        onClick={(e) => {
                            e.preventDefault();
                            const targetElement = document.getElementById('products');
                            if (targetElement) {
                                const headerOffset = 80;
                                const elementPosition = targetElement.getBoundingClientRect().top;
                                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                                window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                            }
                        }}
                        className="inline-block bg-gradient-to-r from-cyan-500 to-pink-500 text-white font-bold font-orbitron px-8 py-4 rounded-full text-lg uppercase tracking-wider
                                   transform hover:scale-105 transition-all duration-300
                                   shadow-[0_0_20px_rgba(0,255,255,0.4),_0_0_20px_rgba(236,72,153,0.4)] hover:shadow-[0_0_35px_rgba(0,255,255,0.6),_0_0_35px_rgba(236,72,153,0.6)]"
                    >
                        Ver Productos
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;