import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Calendar, 
  Users, 
  Wifi, 
  Car, 
  Coffee, 
  Tv, 
  Wind, 
  Star,
  MapPin,
  Clock,
  CheckCircle
} from 'lucide-react';

const Habitaciones = () => {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');

  const rooms = [
    {
      id: 1,
      name: "Suite Ejecutiva",
      price: 299,
      originalPrice: 399,
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      size: "45 m²",
      capacity: "2 personas",
      amenities: ["WiFi Premium", "Vista al mar", "Minibar", "Aire acondicionado", "TV 55\"", "Servicio 24h"],
      rating: 4.9,
      reviews: 234,
      available: true
    },
    {
      id: 2,
      name: "Habitación Deluxe",
      price: 199,
      originalPrice: 249,
      image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80",
      size: "35 m²",
      capacity: "2 personas",
      amenities: ["WiFi Gratis", "Vista ciudad", "Cafetera", "Aire acondicionado", "TV 43\"", "Desayuno incluido"],
      rating: 4.7,
      reviews: 189,
      available: true
    },
    {
      id: 3,
      name: "Suite Presidential",
      price: 599,
      originalPrice: 799,
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      size: "85 m²",
      capacity: "4 personas",
      amenities: ["WiFi Premium", "Vista panorámica", "Jacuzzi privado", "Sala de estar", "TV 65\"", "Mayordomo 24h"],
      rating: 5.0,
      reviews: 67,
      available: false
    },
    {
      id: 4,
      name: "Habitación Estándar",
      price: 149,
      originalPrice: 179,
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      size: "25 m²",
      capacity: "2 personas",
      amenities: ["WiFi Gratis", "Vista jardín", "Aire acondicionado", "TV 32\"", "Escritorio", "Baño privado"],
      rating: 4.5,
      reviews: 421,
      available: true
    }
  ];

  const handleSearch = () => {
    // Aquí se implementaría la búsqueda real
    console.log('Searching for rooms:', { checkIn, checkOut, guests });
  };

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
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
              Nuestras <span className="text-gradient">Habitaciones</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Descubre espacios diseñados para tu comodidad y bienestar. Cada habitación combina elegancia moderna con amenidades de lujo.
            </p>
          </motion.div>

          {/* Search Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card className="glass-card max-w-4xl mx-auto">
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="checkin">Check-in</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="checkin"
                        type="date"
                        className="pl-10"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="checkout">Check-out</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="checkout"
                        type="date"
                        className="pl-10"
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="guests">Huéspedes</Label>
                    <div className="relative">
                      <Users className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="guests"
                        type="number"
                        min="1"
                        max="8"
                        className="pl-10"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                      />
                    </div>
                  </div>
                  
                  <div className="flex items-end">
                    <Button onClick={handleSearch} className="w-full btn-primary">
                      Buscar Disponibilidad
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {rooms.map((room, index) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className={`glass-card border-border/50 overflow-hidden ${!room.available ? 'opacity-75' : ''}`}>
                  <div className="relative">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge variant={room.available ? "default" : "secondary"} className="bg-primary/90 text-white">
                        {room.available ? "Disponible" : "No Disponible"}
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <Badge variant="secondary" className="bg-white/90 text-foreground">
                        -{Math.round(((room.originalPrice - room.price) / room.originalPrice) * 100)}%
                      </Badge>
                    </div>
                  </div>
                  
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-xl font-display">{room.name}</CardTitle>
                        <div className="flex items-center mt-2 text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4 mr-1" />
                          <span>{room.size}</span>
                          <Users className="h-4 w-4 ml-4 mr-1" />
                          <span>{room.capacity}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center mb-1">
                          <Star className="h-4 w-4 text-primary fill-primary mr-1" />
                          <span className="font-semibold">{room.rating}</span>
                          <span className="text-muted-foreground text-sm ml-1">({room.reviews})</span>
                        </div>
                        <div className="text-sm text-muted-foreground line-through">
                          ${room.originalPrice}
                        </div>
                        <div className="text-2xl font-bold text-primary">
                          ${room.price}
                        </div>
                        <div className="text-xs text-muted-foreground">por noche</div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2">Amenidades incluidas:</h4>
                        <div className="grid grid-cols-2 gap-2">
                          {room.amenities.map((amenity, idx) => (
                            <div key={idx} className="flex items-center text-sm text-muted-foreground">
                              <CheckCircle className="h-3 w-3 text-primary mr-2 flex-shrink-0" />
                              {amenity}
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          className="flex-1"
                          disabled={!room.available}
                        >
                          Ver Detalles
                        </Button>
                        <Button 
                          className="flex-1 btn-primary"
                          disabled={!room.available}
                        >
                          {room.available ? "Reservar Ahora" : "No Disponible"}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold mb-4">
              Todas las Habitaciones <span className="text-gradient">Incluyen</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Amenidades estándar que hacen de tu estadía una experiencia excepcional
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Wifi, title: "WiFi Premium", description: "Internet de alta velocidad" },
              { icon: Car, title: "Parking Gratuito", description: "Estacionamiento seguro" },
              { icon: Coffee, title: "Desayuno", description: "Buffet continental" },
              { icon: Tv, title: "TV Inteligente", description: "Netflix y streaming" },
              { icon: Wind, title: "Aire Acondicionado", description: "Clima personalizado" },
              { icon: Clock, title: "Check-in 24h", description: "Recepción siempre abierta" },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <feature.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Habitaciones;