import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Mitchell',
    location: 'Los Angeles, CA',
    text: 'Decobay Interiors transformed our home beyond our wildest dreams. Their attention to detail and understanding of our vision was exceptional. Every room feels like a work of art.',
    rating: 5,
  },
  {
    name: 'Emily Richardson',
    location: 'San Francisco, CA',
    text: 'Working with the Decobay team was an absolute pleasure. They listened to our needs and created spaces that are both beautiful and functional. Highly recommend!',
    rating: 5,
  },
  {
    name: 'Jessica Chen',
    location: 'San Diego, CA',
    text: 'The kitchen and bathroom remodel exceeded all expectations. The design is timeless and the quality of work is outstanding. We love our new home!',
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="font-body text-gold text-sm tracking-[0.3em] uppercase mb-4 block">
            Client Love
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            What They <span className="italic">Say</span>
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative bg-cream p-8 lg:p-10"
            >
              <Quote className="absolute top-6 right-6 text-gold/20" size={48} />
              
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-gold text-gold" />
                ))}
              </div>

              <p className="font-body text-foreground leading-relaxed mb-8 relative z-10">
                "{testimonial.text}"
              </p>

              <div className="border-t border-border pt-6">
                <p className="font-display text-lg text-foreground">
                  {testimonial.name}
                </p>
                <p className="font-body text-sm text-muted-foreground">
                  {testimonial.location}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
