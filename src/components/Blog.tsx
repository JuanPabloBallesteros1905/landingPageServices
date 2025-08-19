import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, Filter } from 'lucide-react';
import { BlogPost } from '../types';

const Blog: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Todos');

  const categories = ['Todos', 'Ansiedad', 'Relaciones', 'Autoestima', 'Familia', 'Bienestar'];

  const blogPosts: BlogPost[] = [
    {
      id: '1',
      title: 'Cómo Manejar la Ansiedad en el Trabajo',
      excerpt: 'Estrategias prácticas para reducir el estrés laboral y mantener un equilibrio saludable entre trabajo y vida personal.',
      content: 'Contenido completo del artículo...',
      category: 'Ansiedad',
      date: '2024-01-15',
      readTime: '5 min',
      image: 'https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: '2',
      title: 'Construyendo Relaciones Saludables',
      excerpt: 'Los fundamentos de una comunicación efectiva y cómo establecer límites saludables en tus relaciones.',
      content: 'Contenido completo del artículo...',
      category: 'Relaciones',
      date: '2024-01-10',
      readTime: '7 min',
      image: 'https://images.pexels.com/photos/3762800/pexels-photo-3762800.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: '3',
      title: 'El Poder de la Autocompasión',
      excerpt: 'Descubre cómo tratarte con amabilidad y desarrollar una relación más positiva contigo mismo.',
      content: 'Contenido completo del artículo...',
      category: 'Autoestima',
      date: '2024-01-05',
      readTime: '6 min',
      image: 'https://images.pexels.com/photos/3759657/pexels-photo-3759657.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: '4',
      title: 'Navegando los Conflictos Familiares',
      excerpt: 'Herramientas para resolver disagreements familiares y fortalecer los vínculos con tus seres queridos.',
      content: 'Contenido completo del artículo...',
      category: 'Familia',
      date: '2024-01-01',
      readTime: '8 min',
      image: 'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: '5',
      title: 'Mindfulness para Principiantes',
      excerpt: 'Una guía simple para comenzar con la práctica del mindfulness y sus beneficios para tu bienestar mental.',
      content: 'Contenido completo del artículo...',
      category: 'Bienestar',
      date: '2023-12-28',
      readTime: '4 min',
      image: 'https://images.pexels.com/photos/3760691/pexels-photo-3760691.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: '6',
      title: 'Superando la Baja Autoestima',
      excerpt: 'Estrategias efectivas para identificar y cambiar los patrones de pensamiento negativo sobre ti mismo.',
      content: 'Contenido completo del artículo...',
      category: 'Autoestima',
      date: '2023-12-25',
      readTime: '9 min',
      image: 'https://images.pexels.com/photos/3760607/pexels-photo-3760607.jpeg?auto=compress&cs=tinysrgb&w=600'
    }
  ];

  const filteredPosts = activeCategory === 'Todos' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  return (
    <section id="blog" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Blog & Recursos
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Artículos, consejos y recursos para apoyar tu bienestar emocional y crecimiento personal.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Filter className="w-5 h-5 text-gray-400 mr-2 mt-2" />
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                activeCategory === category
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, index) => (
            <motion.article
              key={post.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className="aspect-w-16 aspect-h-9 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 text-xs font-medium bg-blue-100 text-blue-600 rounded-full">
                    {post.category}
                  </span>
                  <div className="flex items-center text-sm text-gray-500 space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-200">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>{new Date(post.date).toLocaleDateString('es-ES')}</span>
                  </div>
                  
                  <button className="flex items-center text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200">
                    <span className="mr-1">Leer más</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">¿Quieres más recursos?</h3>
            <p className="text-gray-700 mb-6">
              Suscríbete a mi newsletter para recibir artículos, tips y recursos directamente en tu correo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Tu email"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
              <motion.button
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Suscribirme
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Blog;