import React from 'react';
import { WHATSAPP_URL } from '../constants';

const SocialIcon: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300">
        {children}
    </a>
);

const Footer: React.FC = () => {
    const contactMessage = "Hola, tengo una consulta sobre sus servicios.";
    const whatsappContactUrl = `${WHATSAPP_URL}?text=${encodeURIComponent(contactMessage)}`;
    const facebookUrl = "https://www.facebook.com/profile.php?id=61580067686446&mibextid=ZbWKwL";

    return (
        <footer id="contact" className="bg-black border-t border-cyan-400/20 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto text-center">
                <h3 className="text-2xl font-orbitron font-bold mb-4">
                    KEYS <span className="text-cyan-400">BOL+</span>
                </h3>
                <p className="text-gray-400 mb-6">Tu fuente confiable para licencias digitales.</p>
                <div className="flex justify-center space-x-6 mb-8">
                    <SocialIcon href={facebookUrl}>
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
                    </SocialIcon>
                    <SocialIcon href={facebookUrl}>
                         <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.012-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.08 2.525c.636-.247 1.363-.416 2.427-.465C9.53 2.013 9.884 2 12.315 2zM12 7a5 5 0 100 10 5 5 0 000-10zm0-2a7 7 0 110 14 7 7 0 010-14zm6.406-2.34a1.25 1.25 0 100 2.5 1.25 1.25 0 000-2.5z" clipRule="evenodd" /></svg>
                    </SocialIcon>
                    <SocialIcon href={whatsappContactUrl}>
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.06 22L7.31 20.62C8.75 21.41 10.36 21.82 12.04 21.82C17.5 21.82 21.95 17.37 21.95 11.91C21.95 9.28 20.93 6.81 19.05 4.93C17.17 3.05 14.7 2 12.04 2M12.04 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.43 7.65 20.29 9.71 20.29 11.91C20.29 16.49 16.62 20.16 12.04 20.16C10.5 20.16 9.03 19.78 7.74 19.06L7.48 18.92L4.54 19.82L5.45 17L5.3 16.72C4.53 15.36 4.11 13.7 4.11 11.91C4.11 7.33 7.78 3.67 12.04 3.67M9.13 7.5C8.91 7.5 8.7 7.57 8.52 7.89C8.34 8.21 7.76 8.84 7.76 9.99C7.76 11.14 8.54 12.23 8.66 12.38C8.78 12.53 10.13 14.74 12.28 15.6C14.12 16.34 14.43 16.2 14.78 16.16C15.22 16.11 16.1 15.54 16.28 14.9C16.47 14.26 16.47 13.74 16.4 13.64C16.32 13.54 16.18 13.48 15.91 13.34C15.64 13.2 14.59 12.69 14.36 12.6C14.13 12.51 13.97 12.47 13.81 12.73C13.65 12.99 13.11 13.61 12.97 13.75C12.83 13.89 12.69 13.91 12.42 13.8C12.15 13.69 11.23 13.37 10.15 12.42C9.29 11.66 8.73 10.72 8.58 10.46C8.43 10.2 8.54 10.08 8.65 9.97C8.75 9.87 8.86 9.72 8.98 9.58C9.1 9.44 9.15 9.34 9.23 9.16C9.31 8.98 9.27 8.84 9.19 8.7C9.11 8.56 8.91 8.13 8.7 7.7C8.5 7.28 8.3 7.32 8.15 7.32L8.15 7.32C8.15 7.32 8.1 7.32 8.1 7.32" /></svg>
                    </SocialIcon>
                    <SocialIcon href={facebookUrl}>
                       <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
                    </SocialIcon>
                </div>
                <div className="text-gray-500 text-sm">
                    &copy; {new Date().getFullYear()} KEYS BOL+. Todos los derechos reservados.
                </div>
            </div>
        </footer>
    );
};

export default Footer;