import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Heart } from 'lucide-react';
import LoginModal from '@/components/LoginModal.jsx';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/components/ui/use-toast';

const VanranginiLanding = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [email, setEmail] = useState('');
  const { isAuthenticated, currentUser, logout } = useAuth();
  const { toast } = useToast();

  // Product data
  const products = [
    {
      id: 1,
      name: 'Peacock Majesty',
      price: 320,
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=600&fit=crop',
      description: 'Elegant peacock-inspired necklace with emerald accents'
    },
    {
      id: 2,
      name: 'Forest Berry Ring',
      price: 280,
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop',
      description: 'Nature-inspired berry ring with ruby gemstones'
    },
    {
      id: 3,
      name: 'Elephant Delight',
      price: 350,
      image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=600&fit=crop',
      description: 'Majestic elephant pendant in gold and diamonds'
    },
    {
      id: 4,
      name: 'Tropical Toucan Earrings',
      price: 295,
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=600&fit=crop',
      description: 'Vibrant toucan-inspired earrings with colorful gems'
    }
  ];

  // Testimonials data
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      quote: 'The Peacock Majesty necklace is absolutely stunning! The craftsmanship is exceptional and I receive compliments everywhere I go.',
      avatar: 'https://i.pravatar.cc/150?img=1'
    },
    {
      id: 2,
      name: 'Emily Chen',
      quote: 'I love how each piece tells a story of nature. The Forest Berry Ring is my favorite - it\'s like wearing a piece of the forest!',
      avatar: 'https://i.pravatar.cc/150?img=5'
    },
    {
      id: 3,
      name: 'Maria Garcia',
      quote: 'Vanrangini jewelry is unique and beautifully made. The attention to detail is remarkable. I\'m a customer for life!',
      avatar: 'https://i.pravatar.cc/150?img=9'
    }
  ];

  // Crafting steps data
  const craftingSteps = [
    {
      id: 1,
      title: 'Design',
      image: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=500&h=500&fit=crop',
      description: 'Inspired by nature\'s beauty'
    },
    {
      id: 2,
      title: 'Craft',
      image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=500&h=500&fit=crop',
      description: 'Handcrafted with precision'
    },
    {
      id: 3,
      title: 'Perfect',
      image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=500&h=500&fit=crop',
      description: 'Polished to perfection'
    }
  ];

  // Intersection Observer for fade-in animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('.fade-in-section');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const handleExploreClick = () => {
    if (!isAuthenticated) {
      setShowLoginModal(true);
    } else {
      toast({
        title: `Welcome back, ${currentUser?.name || 'Jewelry Lover'}!`,
        description: 'Explore our exclusive collection below.',
      });
      document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email) {
      toast({
        title: 'Thank you for subscribing!',
        description: 'You\'ll receive our latest updates and exclusive offers.',
      });
      setEmail('');
    }
  };

  return (
    <>
      <Helmet>
        <title>Vanrangini - Where Nature Inspires Jewelry</title>
        <meta name="description" content="Discover exquisite handcrafted jewelry inspired by nature's beauty. Explore our collection of unique pieces including Peacock Majesty, Forest Berry Ring, and more." />
        <link href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Playfair+Display:wght@400;600;700&family=Lato:wght@300;400;700&display=swap" rel="stylesheet" />
      </Helmet>

      <div className="relative overflow-hidden bg-gradient-to-b from-[#2d5016] to-[#1a2f0d]">
        {/* Floating leaves animation */}
       {/* Falling green leaves */}
<div className="fixed inset-0 z-10 pointer-events-none overflow-hidden">
  {[...Array(30)].map((_, i) => (
    <span
      key={i}
      className="leaf"
      style={{
        left: `${Math.random() * 100}%`,
        fontSize: `${18 + Math.random() * 26}px`,
        animationDuration: `${10 + Math.random() * 10}s`,
        animationDelay: `${Math.random() * 10}s`,
      }}
    >
      🍃
    </span>
  ))}
</div>

        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Background Image with CSS Parallax */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-scroll md:bg-fixed"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1693773623871-91439936d23b')`,
              zIndex: 0
            }}
          />
          
          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-black/40 z-10" />
          
          <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-7xl md:text-9xl font-bold mb-6 text-[#d4af37]"
              style={{ fontFamily: "'Great Vibes', cursive", textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}
            >
              Vanrangini
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-2xl md:text-3xl text-white mb-8 font-light"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Where Nature Inspires Jewelry
            </motion.p>
            
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              onClick={handleExploreClick}
              className="bg-[#8b6f47] hover:bg-[#a0826d] text-white font-semibold py-4 px-10 rounded-full text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              Explore the Collection
            </motion.button>

            {isAuthenticated && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-6"
              >
                <button
                  onClick={logout}
                  className="text-white/80 hover:text-white underline text-sm transition-colors"
                >
                  Logout
                </button>
              </motion.div>
            )}
          </div>
        </section>

        {/* Product Showcase Section */}
        <section id="products" className="py-20 px-4 bg-gradient-to-b from-[#2d5016] to-[#3d6b1f] fade-in-section relative z-20">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold text-center mb-4 text-[#d4af37]" style={{ fontFamily: "'Playfair Display', serif" }}>
              Our Collection
            </h2>
            <p className="text-center text-white/80 mb-16 text-lg">Handcrafted pieces inspired by nature's wonders</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {products.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="product-card bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 group"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-semibold mb-2 text-[#d4af37]" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {product.name}
                    </h3>
                    <p className="text-white/70 text-sm mb-4">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-3xl font-bold text-[#c9a961]">${product.price}</span>
                      <button className="bg-[#8b6f47] hover:bg-[#a0826d] text-white px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105">
                        View Details
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Crafted with Care Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-[#3d6b1f] to-[#2d5016] fade-in-section relative z-20">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold text-center mb-4 text-[#d4af37]" style={{ fontFamily: "'Playfair Display', serif" }}>
              Crafted with Care
            </h2>
            <p className="text-center text-white/80 mb-16 text-lg">Every piece tells a story of dedication and artistry</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {craftingSteps.map((step, index) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="text-center group"
                >
                  <div className="relative overflow-hidden rounded-2xl mb-6 shadow-2xl">
                    <img
                      src={step.image}
                      alt={step.title}
                      className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2d5016]/80 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-3xl font-bold text-[#d4af37] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                        {step.title}
                      </h3>
                      <p className="text-white/90">{step.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-[#2d5016] to-[#3d6b1f] fade-in-section relative z-20">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold text-center mb-4 text-[#d4af37]" style={{ fontFamily: "'Playfair Display', serif" }}>
              What Our Customers Say
            </h2>
            <p className="text-center text-white/80 mb-16 text-lg">Loved by jewelry enthusiasts worldwide</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  viewport={{ once: true }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                >
                  <div className="flex items-center mb-6">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full border-4 border-[#d4af37] mr-4"
                    />
                    <div>
                      <h4 className="text-xl font-semibold text-[#d4af37]">{testimonial.name}</h4>
                      <div className="flex text-[#c9a961]">
                        {[...Array(5)].map((_, i) => (
                          <Heart key={i} size={16} fill="currentColor" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-white/90 italic leading-relaxed">"{testimonial.quote}"</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-[#3d6b1f] to-[#2d5016] fade-in-section relative z-20">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-5xl md:text-6xl font-bold mb-4 text-[#d4af37]" style={{ fontFamily: "'Playfair Display', serif" }}>
              Stay Connected
            </h2>
            <p className="text-white/80 mb-8 text-lg">Subscribe to receive exclusive offers and new collection updates</p>
            
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col md:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-6 py-4 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-[#d4af37] transition-all duration-300"
              />
              <button
                type="submit"
                className="bg-[#8b6f47] hover:bg-[#a0826d] text-white font-semibold py-4 px-10 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-[#1a2f0d] py-12 px-4 relative z-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div>
                <h3 className="text-3xl font-bold mb-4 text-[#d4af37]" style={{ fontFamily: "'Great Vibes', cursive" }}>
                  Vanrangini
                </h3>
                <p className="text-white/70">Where nature inspires timeless beauty</p>
              </div>
              
              <div>
                <h4 className="text-xl font-semibold mb-4 text-[#d4af37]">Contact Us</h4>
                <div className="space-y-3 text-white/70">
                  <div className="flex items-center gap-2">
                    <Mail size={18} />
                    <span>info@vanrangini.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone size={18} />
                    <span>+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={18} />
                    <span>123 Jewelry Lane, New York, NY</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="text-xl font-semibold mb-4 text-[#d4af37]">Follow Us</h4>
                <div className="flex gap-4">
                  <a href="#" className="text-white/70 hover:text-[#d4af37] transition-colors duration-300">
                    <Facebook size={24} />
                  </a>
                  <a href="#" className="text-white/70 hover:text-[#d4af37] transition-colors duration-300">
                    <Instagram size={24} />
                  </a>
                  <a href="#" className="text-white/70 hover:text-[#d4af37] transition-colors duration-300">
                    <Twitter size={24} />
                  </a>
                </div>
              </div>
            </div>
            
            <div className="border-t border-white/20 pt-8 text-center text-white/60">
              <p>&copy; 2026 Vanrangini. All rights reserved. Crafted with love and nature's inspiration.</p>
            </div>
          </div>
        </footer>

        {/* Login Modal */}
        {showLoginModal && <LoginModal onClose={() => setShowLoginModal(false)} />}
      </div>
    </>
  );
};

export default VanranginiLanding;