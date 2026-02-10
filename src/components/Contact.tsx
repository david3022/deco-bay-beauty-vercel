import { motion } from 'framer-motion';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Thank you for your message! We\'ll be in touch soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-cream">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-body text-gold text-sm tracking-[0.3em] uppercase mb-4 block">
              Get in Touch
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 leading-[1.1]">
              Let's Create
              <br />
              <span className="italic">Together</span>
            </h2>
            <div className="w-16 h-px bg-gold mb-8" />
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              Ready to transform your space? We'd love to hear from you. 
              Share your vision with us and let's start creating the home 
              of your dreams.
            </p>

            <div className="space-y-6">
              <div>
                <p className="font-display text-lg text-foreground mb-1">
                  Schedule a Consultation
                </p>
                <p className="font-body text-muted-foreground text-sm">
                  Book a free 30-minute discovery call to discuss your project.
                </p>
              </div>
              <div>
                <p className="font-display text-lg text-foreground mb-1">
                  Visit Our Studio
                </p>
                <p className="font-body text-muted-foreground text-sm">
                  By appointment only. California, United States.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-body text-sm text-foreground mb-2 tracking-wider uppercase"
                  >
                    Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="bg-background border-border font-body focus:border-gold focus:ring-gold"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block font-body text-sm text-foreground mb-2 tracking-wider uppercase"
                  >
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    className="bg-background border-border font-body focus:border-gold focus:ring-gold"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block font-body text-sm text-foreground mb-2 tracking-wider uppercase"
                >
                  Phone (Optional)
                </label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="(123) 456-7890"
                  className="bg-background border-border font-body focus:border-gold focus:ring-gold"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block font-body text-sm text-foreground mb-2 tracking-wider uppercase"
                >
                  Tell Us About Your Project
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your vision, the spaces you'd like to transform, your timeline..."
                  rows={6}
                  required
                  className="bg-background border-border font-body resize-none focus:border-gold focus:ring-gold"
                />
              </div>

              <Button
                type="submit"
                variant="elegant"
                size="xl"
                className="w-full sm:w-auto"
              >
                Send Message
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
