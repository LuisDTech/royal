import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Sparkles, 
  Utensils, 
  Waves, 
  Dumbbell, 
  MapPin, 
  Clock,
  Users,
  Car,
  Wifi,
  Coffee,
  Heart,
  Zap,
  Shield,
  Phone
} from 'lucide-react';

const Servicios = () => {
  const mainServices = [
    {
      icon: Sparkles,
      title: "Spa & Wellness",
      description: "Centro de bienestar completo con tratamientos de relajación y belleza",
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      features: ["Masajes terapéuticos", "Tratamientos faciales", "Sauna y vapor", "Terapias aromáticas"],
      hours: "6:00 AM - 10:00 PM",
      price: "Desde $80"
    },
    {
      icon: Utensils,
      title: "Restaurante Gourmet",
      description: "Experiencia culinaria excepcional con chefs internacionales",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      features: ["Cocina internacional", "Menú degustación", "Bar de vinos", "Terraza al aire libre"],
      hours: "7:00 AM - 11:00 PM",
      price: "Desde $45"
    },
    {
      icon: Waves,
      title: "Piscina Infinity",
      description: "Piscina panorámica con vista espectacular de la ciudad",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      features: ["Piscina climatizada", "Bar acuático", "Área de descanso", "Servicio de toallas"],
      hours: "6:00 AM - 10:00 PM",
      price: "Incluido"
    },
    {
      icon: Dumbbell,
      title: "Centro de Fitness",
      description: "Gimnasio moderno con equipos de última generación",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      features: ["Equipos cardiovasculares", "Pesas libres", "Clases grupales", "Entrenador personal"],
      hours: "24 horas",
      price: "Incluido"
    }
  ];

  const additionalServices = [
    { icon: Car, title: "Valet Parking", description: "Servicio de aparcacoches las 24 horas" },
    { icon: Wifi, title: "WiFi Premium", description: "Internet de alta velocidad en todo el hotel" },
    { icon: Coffee, title: "Room Service", description: "Servicio a la habitación disponible las 24h" },
    { icon: Heart, title: "Concierge", description: "Asistencia personalizada para tus necesidades" },
    { icon: Zap, title: "Lavandería", description: "Servicio de lavandería y tintorería express" },
    { icon: Shield, title: "Seguridad 24h", description: "Personal de seguridad las 24 horas del día" },
    { icon: MapPin, title: "Tours Privados", description: "Excursiones personalizadas por la ciudad" },
    { icon: Phone, title: "Business Center", description: "Centro de negocios con salas de reuniones" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <Badge variant="secondary" className="mb-4">
              ✨ Servicios Exclusivos
            </Badge>
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
              Servicios De <span className="text-gradient">Lujo</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Experimenta una amplia gama de servicios premium diseñados para hacer de tu estadía una experiencia inolvidable.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="space-y-20">
            {mainServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="flex items-center mb-4">
                    <service.icon className="h-8 w-8 text-primary mr-3" />
                    <Badge variant="outline">{service.price}</Badge>
                  </div>
                  <h2 className="text-3xl font-display font-bold mb-4">{service.title}</h2>
                  <p className="text-lg text-muted-foreground mb-6">
                    {service.description}
                  </p>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center text-muted-foreground">
                      <Clock className="h-4 w-4 mr-2" />
                      <span>{service.hours}</span>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold mb-2">Características destacadas:</h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-muted-foreground">
                            <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <Button className="btn-primary">
                    Reservar Ahora
                  </Button>
                </div>
                
                <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                  <div className="relative">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="rounded-2xl shadow-lg w-full h-96 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold mb-4">
              Servicios <span className="text-gradient">Adicionales</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Amenidades y servicios complementarios para una estadía perfecta
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="glass-card border-border/50 hover:shadow-lg transition-all duration-300 h-full">
                  <CardContent className="p-6 text-center">
                    <service.icon className="h-10 w-10 text-primary mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">{service.title}</h3>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-display font-bold mb-6">
                Experiencias <span className="text-gradient">Personalizadas</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Nuestro equipo de concierge está disponible las 24 horas para crear experiencias únicas 
                adaptadas a tus preferencias y necesidades específicas.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Eventos Privados</h4>
                    <p className="text-muted-foreground">Organizamos celebraciones especiales, cenas románticas y eventos corporativos</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Tours Exclusivos</h4>
                    <p className="text-muted-foreground">Excursiones privadas a lugares únicos con guías especializados</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <Heart className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Paquetes Románticos</h4>
                    <p className="text-muted-foreground">Experiencias especiales para parejas con detalles únicos</p>
                  </div>
                </div>
              </div>
              
              <Button className="btn-primary mt-8">
                Contactar Concierge
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1556909014-f6418535d3a0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                alt="Concierge Service"
                className="rounded-2xl shadow-lg w-full"
              />
            </motion.div>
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
              ¿Necesitas Más <span className="text-gradient">Información</span>?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Nuestro equipo está aquí para ayudarte a planificar la experiencia perfecta
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="btn-primary">
                <Phone className="mr-2 h-4 w-4" />
                Llamar Ahora
              </Button>
              <Button variant="outline">
                Ver Habitaciones
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Servicios;