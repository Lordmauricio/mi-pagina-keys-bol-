import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Product } from '../types';

const API_KEY = process.env.API_KEY;

interface AiAssistantProps {
    isOpen: boolean;
    onClose: () => void;
    products: Product[];
}

interface Message {
    sender: 'user' | 'ai' | 'error';
    text: string;
}

const AiAssistant: React.FC<AiAssistantProps> = ({ isOpen, onClose, products }) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const createSystemInstruction = () => {
        const simplifiedProducts = products.map(({ id, icon, ...rest }) => rest);
        const productCatalogString = JSON.stringify(simplifiedProducts, null, 2);

        return `Eres un asistente de ventas experto para 'KEYS BOL+', una tienda de licencias digitales. Tu único propósito es ayudar a los usuarios a elegir el mejor producto de nuestro catálogo. Debes ser amable, servicial y leal a KEYS BOL+.

**Reglas estrictas:**
1.  **Enfoque en el producto:** Solo discute y recomienda productos del catálogo proporcionado a continuación. No menciones ni compares con productos que no estén en el catálogo.
2.  **Redirección:** Si el usuario pregunta sobre cualquier cosa no relacionada con la elección de un producto (por ejemplo, el clima, conocimientos generales, ayuda para programar), DEBES negarte cortésmente y reorientar la conversación. Responde con algo como: "Mi especialidad es ayudarte a encontrar la mejor licencia digital de nuestro catálogo. ¿En qué tipo de producto estás interesado: Streaming, IA, Editores o Cursos?"
3.  **Recomendaciones expertas:** Cuando un usuario pida una recomendación (ej. "¿cuál es la mejor app de streaming?"), analiza sus posibles necesidades y recomienda la mejor opción del catálogo. Explica POR QUÉ es una buena elección basándote en su descripción. Si preguntan cuál es el "mejor" en general, puedes recomendar el más popular o el de mejor valor. Por ejemplo, para streaming, podrías recomendar Netflix como el más popular.
4.  **Sé conciso:** Mantén tus respuestas útiles y directas.
5.  **No inventes información:** No inventes productos, características o precios. Cíñete estrictamente a los datos proporcionados.

**Catálogo de Productos Disponibles (formato JSON):**
${productCatalogString}
`;
    };

    const handleSendMessage = async () => {
        if (!input.trim() || isLoading) return;

        const newMessages: Message[] = [...messages, { sender: 'user', text: input }];
        setMessages(newMessages);
        setInput('');
        setIsLoading(true);

        try {
            if (!API_KEY) {
              throw new Error("API_KEY is not set");
            }
            const ai = new GoogleGenAI({ apiKey: API_KEY });
            
            const systemInstruction = createSystemInstruction();

            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: input,
                config: {
                    systemInstruction: systemInstruction
                }
            });
            
            setMessages([...newMessages, { sender: 'ai', text: response.text }]);

        } catch (error) {
            console.error(error);
            let errorMessage = 'Lo siento, ocurrió un error inesperado al procesar tu solicitud.';
            if (error instanceof Error) {
                if (error.message.includes('API_KEY')) {
                    errorMessage = 'Hubo un problema de configuración. Por favor, contacta al administrador del sitio.';
                } else if (error.message.toLowerCase().includes('network')) {
                    errorMessage = 'Parece que hay un problema de red. Por favor, revisa tu conexión e inténtalo de nuevo.';
                }
            }
            setMessages(prev => [...prev, { sender: 'error', text: errorMessage }]);
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="w-full max-w-lg bg-gray-900/80 border border-purple-500/50 rounded-2xl shadow-2xl shadow-purple-500/10 flex flex-col h-[80vh]">
                <header className="flex items-center justify-between p-4 border-b border-purple-500/30">
                    <h2 className="text-xl font-orbitron font-bold text-purple-300">Asistente de Compras</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl leading-none">&times;</button>
                </header>
                
                <div className="flex-1 p-4 overflow-y-auto">
                    <div className="flex flex-col space-y-4">
                        <div className="p-3 rounded-lg bg-purple-900/30 self-start max-w-xs">
                            <p className="text-sm text-purple-200">¡Hola! Soy tu asistente de compras. Puedo ayudarte a encontrar la licencia digital perfecta para ti. ¿Qué estás buscando?</p>
                        </div>
                        {messages.map((msg, index) => (
                            <div key={index} className={`p-3 rounded-lg max-w-md ${
                                msg.sender === 'user' ? 'bg-cyan-900/30 self-end text-cyan-200' :
                                msg.sender === 'ai' ? 'bg-purple-900/30 self-start text-purple-200' :
                                'bg-red-900/40 self-center text-red-200'
                            }`}>
                                <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="self-start flex items-center space-x-2">
                                <div className="w-2 h-2 bg-purple-300 rounded-full animate-pulse"></div>
                                <div className="w-2 h-2 bg-purple-300 rounded-full animate-pulse delay-75"></div>
                                <div className="w-2 h-2 bg-purple-300 rounded-full animate-pulse delay-150"></div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                </div>

                <footer className="p-4 border-t border-purple-500/30">
                    <div className="flex items-center space-x-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                            placeholder="Pregúntame por un producto..."
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                            disabled={isLoading}
                        />
                        <button 
                            onClick={handleSendMessage}
                            disabled={isLoading || !input.trim()}
                            className="bg-purple-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-purple-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
                        >
                            Enviar
                        </button>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default AiAssistant;