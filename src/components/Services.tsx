import React from 'react';
import { motion } from 'framer-motion';
import ServiceCard from './ServiceCard';
import { Service } from '../types';

const Services: React.FC = () => {
  const services: Service[] = [
    {
      id: '1',
      title: 'Terapia Individual',
      description: 'Sesiones personalizadas para trabajar en tu crecimiento personal y bienestar emocional.',
      icon: 'User',
      fullDescription: 'En las sesiones individuales, trabajamos juntos para identificar y abordar los desafíos específicos que enfrentas. Utilizo principalmente el enfoque cognitivo-conductual, ayudándote a reconocer patrones de pensamiento y comportamiento que pueden estar limitando tu bienestar. Cada sesión está diseñada para ser un espacio seguro donde puedas explorar tus emociones, desarrollar habilidades de afrontamiento y alcanzar tus objetivos personales.',
      price: '$80/sesión'
    },
    {
      id: '2',
      title: 'Terapia de Pareja',
      description: 'Fortalece tu relación y mejora la comunicación con tu pareja.',
      icon: 'Heart',
      fullDescription: 'La terapia de pareja se enfoca en mejorar la comunicación, resolver conflictos y fortalecer la conexión emocional entre ambos. Trabajo con parejas en diferentes etapas de su relación, desde aquellas que buscan mejorar su comunicación hasta las que enfrentan crisis significativas. Utilizamos técnicas probadas como la Terapia Emocional Sistémica y ejercicios de comunicación efectiva.',
      price: '$120/sesión'
    },
    {
      id: '3',
      title: 'Terapia Familiar',
      description: 'Mejora la dinámica familiar y resuelve conflictos en un ambiente de apoyo.',
      icon: 'Users',
      fullDescription: 'Las sesiones familiares están diseñadas para mejorar las relaciones y la comunicación entre todos los miembros de la familia. Trabajamos en la resolución de conflictos, el establecimiento de límites saludables y la creación de un ambiente familiar más armonioso. Cada miembro tiene la oportunidad de expresar sus sentimientos y necesidades en un espacio seguro y estructurado.',
      price: '$140/sesión'
    },
    {
      id: '4',
      title: 'Manejo de Ansiedad',
      description: 'Técnicas especializadas para controlar y reducir los síntomas de ansiedad.',
      icon: 'Brain',
      fullDescription: 'El manejo de la ansiedad requiere un enfoque integral que incluye técnicas de relajación, reestructuración cognitiva y estrategias de afrontamiento. Aprenderás a identificar los triggers de tu ansiedad, desarrollar herramientas para manejar los síntomas físicos y emocionales, y crear un plan personalizado para prevenir futuros episodios de ansiedad.',
      price: '$75/sesión'
    },
    {
      id: '5',
      title: 'Consulta Online',
      description: 'Sesiones virtuales desde la comodidad de tu hogar con la misma calidad profesional.',
      icon: 'Home',
      fullDescription: 'Las sesiones online ofrecen la misma calidad terapéutica que las presenciales, con la ventaja de poder acceder desde cualquier lugar. Utilizo plataformas seguras y encriptadas para garantizar la confidencialidad. Esta modalidad es ideal para personas con horarios complicados, dificultades de movilidad o que prefieren la comodidad de su hogar.',
      price: '$70/sesión'
    },
    {
      id: '6',
      title: 'Talleres Grupales',
      description: 'Sesiones grupales sobre temas específicos como autoestima, habilidades sociales y más.',
      icon: 'Star',
      fullDescription: 'Los talleres grupales son una excelente manera de aprender y crecer junto con otras personas que enfrentan desafíos similares. Ofrezco talleres sobre diversos temas como manejo del estrés, desarrollo de autoestima, habilidades de comunicación y mindfulness. Estos espacios fomentan el apoyo mutuo y el aprendizaje colaborativo.',
      price: '$40/sesión'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Servicios Profesionales
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ofrezco una amplia gama de servicios terapéuticos adaptados a tus necesidades específicas. 
            Cada sesión está diseñada para brindarte el apoyo y las herramientas necesarias para tu bienestar.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="bg-blue-50 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">¿No encuentras lo que buscas?</h3>
            <p className="text-gray-700 mb-6">
              Cada persona es única y sus necesidades también. Si tienes una situación específica 
              o necesitas un enfoque particular, estaré encantada de diseñar un plan de tratamiento personalizado.
            </p>
            <motion.a
              href="#contact"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Consulta Personalizada
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;