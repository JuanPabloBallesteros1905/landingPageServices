import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Shield, FileText, Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Jefferson Ballesteros</h3>
                <p className="text-gray-300">Psicologo</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Acompañamiento profesional para tu bienestar emocional. Más de 5 años de experiencia 
              brindando apoyo psicológico en un ambiente seguro y confidencial.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors duration-200"
              >
                <span className="sr-only">LinkedIn</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a
                href="https://facebook.com"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors duration-200"
              >
                <span className="sr-only">Facebook</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href="https://instagram.com"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors duration-200"
              >
                <span className="sr-only">Instagram</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.987 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.317C4.198 14.81 3.708 13.659 3.708 12.362c0-1.297.49-2.448 1.317-3.323.875-.827 2.026-1.317 3.323-1.317 1.297 0 2.448.49 3.323 1.317.827.875 1.317 2.026 1.317 3.323 0 1.297-.49 2.448-1.317 3.323-.875.827-2.026 1.317-3.323 1.317zm7.718-1.317c-.875.827-2.026 1.317-3.323 1.317-1.297 0-2.448-.49-3.323-1.317-.827-.875-1.317-2.026-1.317-3.323 0-1.297.49-2.448 1.317-3.323.875-.827 2.026-1.317 3.323-1.317 1.297 0 2.448.49 3.323 1.317.827.875 1.317 2.026 1.317 3.323 0 1.297-.49 2.448-1.317 3.323z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Sobre Mí
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#blog" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Blog
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contacto</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-gray-400" />
                <span className="text-gray-300">(123) 456-7890</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-gray-400" />
                <span className="text-gray-300">dra.rosamendoza@email.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-gray-400 mt-1" />
                <span className="text-gray-300">Av. Principal 123, Piso 4<br />Ciudad, Estado 12345</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex flex-wrap items-center space-x-6 mb-4 md:mb-0">
              <a
                href="/privacy"
                className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center space-x-2"
              >
                <Shield className="w-4 h-4" />
                <span>Política de Privacidad</span>
              </a>
              <a
                href="/ethics"
                className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center space-x-2"
              >
                <FileText className="w-4 h-4" />
                <span>Ética Profesional</span>
              </a>
              <a
                href="/terms"
                className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center space-x-2"
              >
                <FileText className="w-4 h-4" />
                <span>Términos y Condiciones</span>
              </a>
            </div>
            <div className="text-gray-400 text-sm">
              © {currentYear} Dra. Rosa Mendoza. Todos los derechos reservados.
            </div>
          </div>
        </div>

        {/* Professional Disclaimer */}
        <div className="mt-6 p-4 bg-gray-800 rounded-lg">
          <p className="text-xs text-gray-400 leading-relaxed">
            <strong>Aviso Profesional:</strong> La información proporcionada en este sitio web es solo para 
            fines educativos y no constituye asesoramiento médico o psicológico. Siempre consulte con un 
            profesional de la salud mental calificado para obtener diagnósticos y tratamientos específicos. 
            En caso de emergencia, contacte inmediatamente a los servicios de emergencia locales.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;