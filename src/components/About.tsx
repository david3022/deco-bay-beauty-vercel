import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import bedroomInterior from '@/assets/bedroom-interior.jpg';

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['5%', '-5%']);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 lg:py-32 bg-cream overflow-hidden"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <motion.img
                style={{ y: imageY }}
                src={bedroomInterior}
                alt="Elegant bedroom design"
                className="w-full h-[110%] object-cover"
              />
            </div>
            {/* Decorative Frame */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-gold/30 -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <span className="font-body text-gold text-sm tracking-[0.3em] uppercase mb-4 block">
              About Us
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 leading-[1.1]">
              Designing Dreams,
              <br />
              <span className="italic">Creating Homes</span>
            </h2>
            <div className="w-16 h-px bg-gold mb-8" />
            <p className="font-body text-muted-foreground leading-relaxed mb-6">
              At Decobay Interiors, we believe that your home should be a 
              reflection of your personality—a sanctuary where beauty meets 
              functionality. Based in sunny California, our team of passionate 
              designers brings together years of expertise and a keen eye for 
              timeless elegance.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              Whether you're looking to redesign a single room or transform 
              your entire home, we work closely with you to understand your 
              vision and bring it to life with meticulous attention to detail 
              and a commitment to excellence.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              {[
                { number: '150+', label: 'Projects' },
                { number: '10+', label: 'Years' },
                { number: '100%', label: 'Satisfaction' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                >
                  <div className="font-display text-3xl md:text-4xl text-gold mb-1">
                    {stat.number}
                  </div>
                  <div className="font-body text-sm text-muted-foreground tracking-wider uppercase">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
