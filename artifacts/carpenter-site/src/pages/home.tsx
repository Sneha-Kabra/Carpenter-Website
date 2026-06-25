import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/navbar';
import { BeforeAfterSlider } from '@/components/before-after-slider';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Star, MapPin, Hammer, Ruler, Leaf } from 'lucide-react';

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

export default function Home() {
  const [activeRoom, setActiveRoom] = useState<'living' | 'kitchen'>('living');

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section id="hero" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-primary/10 z-10"></div>
          <img 
            src="/images/kitchen-after.png" 
            alt="Hero Background" 
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="container relative z-10 px-6 mx-auto">
          <div className="max-w-3xl bg-background/95 backdrop-blur-sm p-8 md:p-12 border-l-4 border-accent">
            <motion.h1 
              className="text-5xl md:text-7xl font-serif text-primary leading-tight mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Raw spaces turned into warm, lived-in masterpieces.
            </motion.h1>
            <motion.p 
              className="text-lg md:text-xl text-muted-foreground font-sans leading-relaxed mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Boutique carpentry and custom furniture crafted in Vermont. We don't just build rooms—we transform them.
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-accent hover:text-primary rounded-none text-base tracking-widest uppercase h-14 px-8" onClick={() => document.getElementById('transformations')?.scrollIntoView({ behavior: 'smooth' })}>
                See Our Work
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Transformations Slider Section */}
      <section id="transformations" className="py-24 md:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="text-sm font-sans tracking-widest text-accent uppercase mb-4">The Centerpiece</h2>
              <h3 className="text-4xl md:text-5xl font-serif mb-8">Before & After Transformations</h3>
              <div className="flex justify-center gap-4">
                <button 
                  onClick={() => setActiveRoom('living')}
                  className={`px-6 py-2 font-sans text-sm tracking-widest uppercase border ${activeRoom === 'living' ? 'bg-accent text-primary border-accent' : 'border-primary-foreground/30 hover:border-accent'}`}
                >
                  Living Area
                </button>
                <button 
                  onClick={() => setActiveRoom('kitchen')}
                  className={`px-6 py-2 font-sans text-sm tracking-widest uppercase border ${activeRoom === 'kitchen' ? 'bg-accent text-primary border-accent' : 'border-primary-foreground/30 hover:border-accent'}`}
                >
                  Kitchen
                </button>
              </div>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <div className="max-w-6xl mx-auto border-4 border-primary-foreground/10 bg-black">
              {activeRoom === 'living' ? (
                <BeforeAfterSlider 
                  beforeImage="/images/living-before.png" 
                  afterImage="/images/living-after.png" 
                />
              ) : (
                <BeforeAfterSlider 
                  beforeImage="/images/kitchen-before.png" 
                  afterImage="/images/kitchen-after.png" 
                />
              )}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-muted">
        <div className="container mx-auto px-6">
          <FadeIn>
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-sm font-sans tracking-widest text-accent uppercase mb-4">Our Expertise</h2>
                <h3 className="text-4xl md:text-5xl font-serif text-primary mb-8">Craftsmanship without compromise.</h3>
                <div className="space-y-8">
                  {[
                    { title: "Custom Furniture", desc: "Dining tables, bed frames, and statement pieces built to outlast generations.", icon: <Hammer className="w-6 h-6 text-accent" /> },
                    { title: "Built-In Cabinetry", desc: "Seamless storage solutions that look like they were born with the house.", icon: <Ruler className="w-6 h-6 text-accent" /> },
                    { title: "Room Renovations", desc: "Whole-room carpentry makeovers from floor to ceiling, bringing warmth to cold spaces.", icon: <Leaf className="w-6 h-6 text-accent" /> }
                  ].map((srv, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="mt-1">{srv.icon}</div>
                      <div>
                        <h4 className="text-xl font-serif text-primary mb-2">{srv.title}</h4>
                        <p className="text-muted-foreground">{srv.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative h-[600px] bg-card border border-border p-4">
                <div className="w-full h-full bg-primary/5 flex items-center justify-center">
                  <img src="/images/living-after.png" alt="Service Showcase" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Story Section */}
      <section id="story" className="py-24 bg-background">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <FadeIn>
            <h2 className="text-sm font-sans tracking-widest text-accent uppercase mb-4">Our Story</h2>
            <h3 className="text-4xl font-serif text-primary mb-8">Two decades of sawdust, sweat, and perfection.</h3>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Founded in Burlington, Vermont, Hartwood & Co. began with a single set of chisels and a reverence for the grain. We are a family-owned boutique studio led by master carpenters. We don't mass-produce. We don't cut corners. 
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Every piece of walnut, oak, and maple that passes through our workshop is selected by hand, dried properly, and shaped with intention. When we install a custom kitchen or hand over a dining table, we leave a piece of our legacy in your home.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6">
          <FadeIn>
            <h2 className="text-sm font-sans tracking-widest text-accent uppercase mb-4 text-center">How We Work</h2>
            <h3 className="text-4xl font-serif text-center mb-16">The Process</h3>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Consultation", desc: "We walk your space, listen to your vision, and take precise measurements." },
                { step: "02", title: "Design", desc: "Detailed 3D models and wood samples are presented for your approval." },
                { step: "03", title: "Crafting", desc: "Your project is built by hand in our Vermont workshop over 6-8 weeks." },
                { step: "04", title: "Installation", desc: "White-glove delivery and flawless installation by the craftsmen themselves." }
              ].map((p, i) => (
                <div key={i} className="text-center group">
                  <div className="text-5xl font-serif text-accent/50 mb-4 group-hover:text-accent transition-colors">{p.step}</div>
                  <h4 className="text-xl font-serif mb-3">{p.title}</h4>
                  <p className="text-primary-foreground/70 text-sm leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-muted">
        <div className="container mx-auto px-6">
          <FadeIn>
            <h2 className="text-sm font-sans tracking-widest text-accent uppercase mb-4 text-center">Client Words</h2>
            <h3 className="text-4xl font-serif text-primary text-center mb-16">Stories of Transformation</h3>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "Eleanor T.", loc: "Stowe, VT", project: "Kitchen Remodel", text: "They turned our cold, clinical kitchen into the warm heart of our home. The walnut island is a masterpiece that our family gathers around every evening." },
                { name: "James & Sarah L.", loc: "Burlington, VT", project: "Home Library", text: "The floor-to-ceiling shelving they built is breathtaking. You can smell the quality of the wood and feel the care in every joint. Unbelievable craftsmanship." },
                { name: "Michael R.", loc: "Montpelier, VT", project: "Custom Dining Table", text: "I asked for a table that my grandkids could one day inherit. Hartwood & Co. delivered a solid oak piece that is so beautiful I almost don't want to eat on it." },
                { name: "The Harrison Family", loc: "Shelburne, VT", project: "Living Room Built-ins", text: "From the first consultation to the final sweep of the sawdust, the team was professional, respectful, and visionary. Our living room feels completely new." },
                { name: "David M.", loc: "Waterbury, VT", project: "Bedroom Suite", text: "They built a custom bed frame and matching dressers that completely elevated our space. The soft amber tones of the wood bring so much peace to the room." }
              ].map((rev, i) => (
                <div key={i} className={`bg-card p-8 border border-border ${i > 2 ? 'md:col-span-1.5' : ''}`}>
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-accent text-accent" />)}
                  </div>
                  <p className="italic text-muted-foreground mb-6 leading-relaxed">"{rev.text}"</p>
                  <div>
                    <div className="font-bold text-primary font-serif">{rev.name}</div>
                    <div className="text-xs text-muted-foreground font-sans uppercase tracking-wider">{rev.project} • {rev.loc}</div>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-5xl">
          <FadeIn>
            <div className="grid md:grid-cols-2 gap-16">
              <div>
                <h2 className="text-sm font-sans tracking-widest text-accent uppercase mb-4">Get in Touch</h2>
                <h3 className="text-4xl font-serif text-primary mb-6">Start your transformation.</h3>
                <p className="text-muted-foreground mb-8">Whether it's a single bespoke piece or an entire room renovation, we'd love to hear about your vision.</p>
                
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <MapPin className="w-6 h-6 text-accent shrink-0" />
                    <div>
                      <div className="font-serif font-bold text-primary">The Workshop</div>
                      <div className="text-muted-foreground">142 Timber Lane<br/>Burlington, VT 05401</div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Hammer className="w-6 h-6 text-accent shrink-0" />
                    <div>
                      <div className="font-serif font-bold text-primary">Contact</div>
                      <div className="text-muted-foreground">hello@hartwoodandco.com<br/>(802) 555-0198</div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Leaf className="w-6 h-6 text-accent shrink-0" />
                    <div>
                      <div className="font-serif font-bold text-primary">Hours</div>
                      <div className="text-muted-foreground">Monday - Friday: 9am - 5pm<br/>Weekends by appointment</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-card p-8 border border-border shadow-sm">
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="Jane Doe" className="rounded-none border-border focus-visible:ring-accent" required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" placeholder="jane@example.com" className="rounded-none border-border focus-visible:ring-accent" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone (Optional)</Label>
                      <Input id="phone" type="tel" placeholder="(555) 000-0000" className="rounded-none border-border focus-visible:ring-accent" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Project Type</Label>
                    <Select defaultValue="kitchen">
                      <SelectTrigger className="rounded-none border-border focus:ring-accent">
                        <SelectValue placeholder="Select a project type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="kitchen">Kitchen Remodel</SelectItem>
                        <SelectItem value="living">Living Room Built-ins</SelectItem>
                        <SelectItem value="bedroom">Bedroom Suite</SelectItem>
                        <SelectItem value="custom">Custom Furniture</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Project Details</Label>
                    <Textarea id="message" placeholder="Tell us about your space and what you're looking for..." className="rounded-none border-border focus-visible:ring-accent min-h-[120px]" required />
                  </div>
                  <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-accent hover:text-primary rounded-none text-base tracking-widest uppercase h-12">
                    Request a Consultation
                  </Button>
                </form>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground border-t border-primary-foreground/10 py-12">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-serif text-2xl font-bold tracking-tight">Hartwood & Co.</div>
          <div className="text-primary-foreground/50 text-sm font-sans tracking-wide text-center">
            &copy; {new Date().getFullYear()} Hartwood & Co. All rights reserved. Crafted in Vermont.
          </div>
        </div>
      </footer>
    </div>
  );
}
