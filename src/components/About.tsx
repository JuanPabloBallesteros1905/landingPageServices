import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Clock, Users } from 'lucide-react';

const About: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const credentials = [
    {
      icon: <GraduationCap className="w-6 h-6" />,
      title: "Licenciatura en Psicología",
      institution: "Universidad Nacional",
      year: "2018"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Maestría en Psicología Clínica",
      institution: "Instituto de Psicología Avanzada",
      year: "2020"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Certificación en Terapia Cognitivo-Conductual",
      institution: "Centro de Formación Profesional",
      year: "2021"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Especialización en Terapia de Parejas",
      institution: "Instituto de Relaciones Humanas",
      year: "2022"
    }
  ];

  const stats = [
    { icon: <Users className="w-8 h-8" />, value: "500+", label: "Pacientes atendidos" },
    { icon: <Clock className="w-8 h-8" />, value: "5+", label: "Años de experiencia" },
    
    { icon: <GraduationCap className="w-8 h-8" />, value: "1000+", label: "Horas de formación continua" }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
          {/* Image */}
          <div className="lg:col-span-5">
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.pexels.com/photos/5699821/pexels-photo-5699821.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Dra. Rosa Mendoza"
                className="rounded-2xl shadow-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-transparent rounded-2xl"></div>
            </motion.div>
          </div>

          {/* Content */}
          <div className="lg:col-span-7 mt-10 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Sobre Mí
              </h2>
              
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <p>
                  Soy la <strong>Dra. Rosa Mendoza</strong>, psicóloga clínica con más de 5 años de experiencia 
                  ayudando a personas a superar sus desafíos emocionales y alcanzar su máximo potencial.
                </p>
                
                <p>
                  Mi enfoque se basa en la <strong>Terapia Cognitivo-Conductual (TCC)</strong>, combinada con 
                  técnicas humanistas que me permiten ofrecer un acompañamiento personalizado y efectivo.
                </p>
                
                <p>
                  Creo firmemente que cada persona tiene la capacidad de sanar y crecer. Mi rol es 
                  proporcionar un espacio seguro, libre de juicios, donde puedas explorar tus emociones 
                  y desarrollar herramientas para una vida más plena.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <motion.button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Ver Certificaciones
                </motion.button>
                <motion.a
                  href="#contact"
                  className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors duration-200"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Contactar
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Stats */}
        <motion.div
          className="flex flex-wrap justify-center gap-20 mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="text-blue-600">
                  {stat.icon}
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Credentials Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Certificaciones y Educación</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-6">
              {credentials.map((credential, index) => (
                <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <div className="text-blue-600">
                      {credential.icon}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{credential.title}</h4>
                    <p className="text-gray-600">{credential.institution}</p>
                    <p className="text-sm text-gray-500">{credential.year}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default About;