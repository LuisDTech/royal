import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  MessageCircle,
  Car,
  Plane,
  Train
} from 'lucide-react';

const Contacto = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "¡Mensaje enviado!",
        description: "Nos pondremos en contacto contigo pronto."
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      setIsSubmitting(false);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Dirección",
      content: "Av. Principal 123, Centro Histórico\nCiudad, País 12345",
      action: "Ver en Google Maps"
    },
    {
      icon: Phone,
      title: "Teléfono",
      content: "+1 (555) 123-4567\n+1 (555) 123-4568",
      action: "Llamar ahora"
    },
    {
      icon: Mail,
      title: "Email",
      content: "info@hotelroyal.com\nreservas@hotelroyal.com",
      action: "Enviar email"
    },
    {
      icon: Clock,
      title: "Horarios",
      content: "Recepción: 24 horas\nConcierge: 6:00 AM - 12:00 AM",
      action: "Ver más"
    }
  ];

  const transportOptions = [
    {
      icon: Plane,
      title: "Desde el Aeropuerto",
      description: "15 minutos en taxi o servicio de traslado privado",
      price: "Traslado desde $35"
    },
    {
      icon: Train,
      title: "Estación de Tren",
      description: "A 5 minutos caminando de la estación central",
      price: "Muy conveniente"
    },
    {
      icon: Car,
      title: "En Automóvil",
      description: "Valet parking disponible las 24 horas",
      price: "Parking desde $25/día"
    }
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
              📞 Contacto
            </Badge>
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
              Contáctanos <span className="text-gradient">Hoy</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Estamos aquí para ayudarte a planificar tu estadía perfecta. Ponte en contacto con nuestro equipo experto.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="glass-card border-border/50 hover:shadow-lg transition-all duration-300 h-full">
                  <CardContent className="p-6 text-center">
                    <info.icon className="h-10 w-10 text-primary mx-auto mb-4" />
                    <h3 className="font-semibold mb-3">{info.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4 whitespace-pre-line">
                      {info.content}
                    </p>
                    <Button variant="outline" size="sm" className="w-full">
                      {info.action}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Main Contact Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Card className="glass-card border-border/50">
                <CardHeader>
                  <CardTitle className="text-2xl font-display flex items-center">
                    <MessageCircle className="h-6 w-6 mr-2 text-primary" />
                    Envíanos un Mensaje
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nombre Completo</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Tu nombre"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="tu@email.com"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Teléfono</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="subject">Asunto</Label>
                        <Input
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          placeholder="Motivo de contacto"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Mensaje</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Escribe tu mensaje aquí..."
                        rows={6}
                        required
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full btn-primary"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        "Enviando..."
                      ) : (
                        <>
                          <Send className="h-4 w-4 mr-2" />
                          Enviar Mensaje
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Map and Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              {/* Map Placeholder */}
              <Card className="glass-card border-border/50">
                <CardContent className="p-0">
                  <div className="h-64 bg-muted rounded-t-lg relative overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                      alt="Hotel Location Map"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                      <Badge className="bg-white text-foreground">
                        <MapPin className="h-4 w-4 mr-1" />
                        Ver mapa interactivo
                      </Badge>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold mb-2">Ubicación Premium</h3>
                    <p className="text-muted-foreground text-sm">
                      Situado en el corazón de la ciudad, con fácil acceso a las principales atracciones turísticas, 
                      centros comerciales y distritos de negocios.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Transportation Options */}
              <Card className="glass-card border-border/50">
                <CardHeader>
                  <CardTitle className="text-xl">Cómo Llegar</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {transportOptions.map((option, index) => (
                    <div key={index} className="flex items-start space-x-4 p-4 rounded-lg bg-muted/30">
                      <option.icon className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                      <div className="flex-1">
                        <h4 className="font-semibold mb-1">{option.title}</h4>
                        <p className="text-sm text-muted-foreground mb-2">
                          {option.description}
                        </p>
                        <Badge variant="outline" className="text-xs">
                          {option.price}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold mb-4">
              Preguntas <span className="text-gradient">Frecuentes</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Respuestas a las consultas más comunes de nuestros huéspedes
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                question: "¿Cuál es el horario de check-in y check-out?",
                answer: "Check-in: 3:00 PM | Check-out: 12:00 PM. Ofrecemos check-in temprano y check-out tardío sujeto a disponibilidad."
              },
              {
                question: "¿Ofrecen traslado desde el aeropuerto?",
                answer: "Sí, ofrecemos servicio de traslado privado desde el aeropuerto. Contacta con reservas para coordinar."
              },
              {
                question: "¿Hay estacionamiento disponible?",
                answer: "Sí, tenemos valet parking disponible las 24 horas con un costo adicional de $25 por día."
              },
              {
                question: "¿Permiten mascotas?",
                answer: "Sí, somos pet-friendly. Se aplican cargos adicionales y políticas específicas para mascotas."
              },
              {
                question: "¿Cuál es la política de cancelación?",
                answer: "Cancelación gratuita hasta 24 horas antes de la llegada. Consulta términos específicos según tarifa."
              },
              {
                question: "¿Tienen wifi gratuito?",
                answer: "Sí, ofrecemos WiFi premium gratuito en todas las áreas del hotel y habitaciones."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="glass-card border-border/50">
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-3 text-primary">
                      {faq.question}
                    </h3>
                    <p className="text-muted-foreground">
                      {faq.answer}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-display font-bold mb-4">
              ¿Listo Para <span className="text-gradient">Reservar</span>?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Nuestro equipo está disponible 24/7 para ayudarte con tu reserva y cualquier consulta especial.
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

export default Contacto;