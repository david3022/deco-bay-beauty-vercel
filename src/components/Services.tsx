import { motion } from 'framer-motion';
import { Home, Palette, Lightbulb, Sofa, Flower2, Sparkles } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Full Home Design',
    description:
      'Complete interior design services for your entire home, creating cohesive and harmonious spaces throughout.',
  },
  {
    icon: Sofa,
    title: 'Room Redesign',
    description:
      'Transform individual rooms with fresh layouts, furniture selections, and decorative elements.',
  },
  {
    icon: Palette,
    title: 'Color Consultation',
    description:
      'Expert color palette development to set the perfect mood and atmosphere for your spaces.',
  },
  {
    icon: Lightbulb,
    title: 'Lighting Design',
    description:
      'Strategic lighting solutions that enhance ambiance and highlight architectural features.',
  },
  {
    icon: Flower2,
    title: 'Kitchen & Bath',
    description:
      'Specialized design for kitchens and bathrooms, combining functionality with luxury finishes.',
  },
  {
    icon: Sparkles,
    title: 'Staging Services',
    description:
      'Professional home staging to maximize appeal and value for real estate listings.',
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 lg:py-32 bg-blush">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="font-body text-gold text-sm tracking-[0.3em] uppercase mb-4 block">
            What We Offer
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            Our <span className="italic">Services</span>
          </h2>
          <p className="font-body text-muted-foreground max-w-2xl mx-auto">
            From concept to completion, we offer comprehensive interior design 
            services tailored to your unique needs and vision.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-background p-8 lg:p-10 hover:shadow-elegant transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-full bg-cream flex items-center justify-center mb-6 group-hover:bg-gold group-hover:text-primary-foreground transition-all duration-500">
                <service.icon size={24} />
              </div>
              <h3 className="font-display text-2xl text-foreground mb-4 group-hover:text-gold transition-colors">
                {service.title}
              </h3>
              <p className="font-body text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
