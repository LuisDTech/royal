import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Utensils, 
  Waves, 
  Dumbbell, 
  Car, 
  Wifi,
  Star,
  Calendar,
  Users,
  MapPin
} from 'lucide-react';

const Home = () => {
  const services = [
    {
      icon: Sparkles,
      title: "Spa & Wellness",
      description: "Relájate en nuestro spa de clase mundial con tratamientos exclusivos"
    },
    {
      icon: Utensils,
      title: "Restaurante Gourmet",
      description: "Experiencia culinaria única con chefs internacionales"
    },
    {
      icon: Waves,
      title: "Piscina Infinity",
      description: "Piscina con vista panorámica de la ciudad"
    },
    {
      icon: Dumbbell,
      title: "Fitness Center",
      description: "Gimnasio equipado con la última tecnología"
    },
    {
      icon: Car,
      title: "Valet Parking",
      description: "Servicio de aparcacoches las 24 horas"
    },
    {
      icon: Wifi,
      title: "WiFi Premium",
      description: "Internet de alta velocidad en todas las áreas"
    }
  ];

  const testimonials = [
    {
      name: "María González",
      rating: 5,
      comment: "Una experiencia inolvidable. El servicio es excepcional y las instalaciones de primera clase."
    },
    {
      name: "Carlos Rodríguez",
      rating: 5,
      comment: "El mejor hotel donde me he hospedado. Cada detalle está cuidado al máximo."
    },
    {
      name: "Ana Martínez",
      rating: 5,
      comment: "Perfecto para una escapada romántica. La vista desde la habitación es espectacular."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 hero-gradient"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')"
          }}
        ></div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <Badge variant="secondary" className="mb-4 bg-white/10 text-white border-white/20">
              ✨ Bienvenido al lujo
            </Badge>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">
              Hotel <span className="text-gradient">Royal</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Donde el lujo se encuentra con la comodidad y cada momento se convierte en un recuerdo inolvidable
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/habitaciones">
                <Button size="lg" className="btn-primary text-lg px-8 py-4">
                  <Calendar className="mr-2 h-5 w-5" />
                  Reservar Ahora
                </Button>
              </Link>
              <Link to="/galeria">
                <Button size="lg" variant="outline" className="text-lg px-8 py-4 border-white/30 text-white hover:bg-white/10">
                  Ver Galería
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold mb-4">
              Servicios <span className="text-gradient">Exclusivos</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Disfruta de amenidades de clase mundial diseñadas para superar todas tus expectativas
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="glass-card hover:shadow-lg transition-all duration-300 border-border/50">
                  <CardContent className="p-6 text-center">
                    <service.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-display font-bold mb-6">
                Una Experiencia <span className="text-gradient">Única</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Nuestro hotel boutique combina elegancia moderna con servicio personalizado. 
                Cada detalle ha sido cuidadosamente diseñado para crear momentos memorables.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Servicio Personalizado</h4>
                    <p className="text-muted-foreground">Atención 24/7 con personal altamente capacitado</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Ubicación Premium</h4>
                    <p className="text-muted-foreground">En el corazón de la ciudad con vistas espectaculares</p>
                  </div>
                </div>
              </div>
              
              <Link to="/servicios" className="inline-block mt-8">
                <Button className="btn-primary">
                  Descubrir Más
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2060&q=80"
                alt="Hotel Lobby"
                className="rounded-2xl shadow-lg w-full"
              />
              <div className="absolute -bottom-6 -right-6 glass-card p-6 rounded-2xl">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">98%</div>
                  <div className="text-sm text-muted-foreground">Satisfacción</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold mb-4">
              Lo Que Dicen Nuestros <span className="text-gradient">Huéspedes</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Experiencias reales de viajeros que eligieron Hotel Royal
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="glass-card border-border/50">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-primary fill-primary" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-4 italic">
                      "{testimonial.comment}"
                    </p>
                    <div className="font-semibold">{testimonial.name}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-display font-bold mb-4">
              ¿Listo Para Vivir <span className="text-gradient">Una Experiencia Única</span>?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Reserva tu estadía y descubre por qué somos el hotel preferido de viajeros exigentes
            </p>
            <Link to="/habitaciones">
              <Button size="lg" className="btn-primary text-lg px-8 py-4">
                <Calendar className="mr-2 h-5 w-5" />
                Reservar Ahora
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;