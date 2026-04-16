import { motion } from 'motion/react';
import { 
  Citrus, 
  Droplets, 
  Sun, 
  Heart, 
  ChefHat, 
  Info,
  ArrowRight,
  Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import LemonFact from './components/LemonFact';

export default function App() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const stagger = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true },
    transition: { staggerChildren: 0.1 }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF5] text-slate-900 font-sans selection:bg-lemon-primary selection:text-lemon-dark">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#FAFAF5]/80 backdrop-blur-md border-b border-lemon-dark/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Citrus className="w-6 h-6 text-lemon-primary fill-lemon-primary" />
            <span className="font-serif font-bold text-xl tracking-tight">Lemonade</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-wider text-slate-500">
            <a href="#benefits" className="hover:text-lemon-dark transition-colors">Benefits</a>
            <a href="#varieties" className="hover:text-lemon-dark transition-colors">Varieties</a>
            <a href="#recipes" className="hover:text-lemon-dark transition-colors">Usage</a>
            <Button variant="ghost" size="sm" className="bg-lemon-primary text-lemon-dark hover:bg-lemon-primary/90 rounded-full px-6">
              Explore
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-template-columns-[1.2fr_1fr] gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <Badge className="mb-6 bg-lemon-accent/20 text-lemon-dark border-none px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                Nature's Liquid Gold
              </Badge>
              <h1 className="text-7xl md:text-9xl font-serif font-bold leading-[0.85] tracking-tighter text-slate-900 mb-8">
                LEMON<br />
                <span className="text-lemon-primary italic">FRESH.</span>
              </h1>
              <p className="text-xl text-slate-600 max-w-lg mb-10 leading-relaxed">
                More than just a garnish. A vibrant burst of sunshine, a culinary powerhouse, and a natural healer. Discover the zest of life.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button className="bg-lemon-dark text-white hover:bg-slate-800 rounded-full px-8 py-6 text-lg group">
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" className="border-lemon-dark/20 rounded-full px-8 py-6 text-lg hover:bg-lemon-primary/10">
                  View Varieties
                </Button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-lemon-primary/20 rounded-[40px] blur-3xl -z-10" />
              <img 
                src="https://images.unsplash.com/photo-1590502593747-42a996133562?q=80&w=1000&auto=format&fit=crop" 
                alt="Fresh Lemons" 
                className="w-full aspect-[4/5] object-cover rounded-[40px] shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-lemon-primary/20 max-w-[200px]"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-5 h-5 text-lemon-primary fill-lemon-primary" />
                  <span className="font-bold text-sm">Vitamin C</span>
                </div>
                <p className="text-xs text-slate-500">One lemon provides about 31mg of Vitamin C, 51% of your daily intake.</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Why We Love Them</h2>
            <p className="text-lg text-slate-500 italic">"When life gives you lemons, make sure you know how amazing they are for you."</p>
          </div>

          <motion.div 
            variants={stagger}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              { 
                icon: <Heart className="w-8 h-8 text-red-400" />, 
                title: "Heart Health", 
                desc: "Research shows that eating fruits and vegetables rich in vitamin C reduces your risk of heart disease and stroke." 
              },
              { 
                icon: <Droplets className="w-8 h-8 text-blue-400" />, 
                title: "Hydration Boost", 
                desc: "Adding lemon to your water makes it more palatable, helping you drink more and stay hydrated throughout the day." 
              },
              { 
                icon: <Sun className="w-8 h-8 text-yellow-500" />, 
                title: "Digestive Aid", 
                desc: "The citric acid in lemons can help boost gastric acid secretion, a digestive fluid that helps your body break down food." 
              }
            ].map((benefit, i) => (
              <motion.div key={i} variants={fadeIn}>
                <Card className="h-full border-none bg-[#FAFAF5] hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="mb-4">{benefit.icon}</div>
                    <CardTitle className="text-2xl font-serif">{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 leading-relaxed">{benefit.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* AI Fact Section */}
      <section className="py-20 bg-lemon-primary/5">
        <LemonFact />
      </section>

      {/* Varieties Section */}
      <section id="varieties" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 tracking-tight">The Lemon Family</h2>
              <p className="text-lg text-slate-600">Not all lemons are created equal. From the sweet Meyer to the classic Eureka, each has its own personality.</p>
            </div>
            <div className="text-right">
              <span className="text-8xl font-serif font-bold text-lemon-primary/20">01</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div {...fadeIn} className="group">
              <div className="relative overflow-hidden rounded-3xl mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1568569350062-ebad3d1944e2?q=80&w=1000&auto=format&fit=crop" 
                  alt="Meyer Lemon" 
                  className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <Badge className="absolute top-4 right-4 bg-white/90 text-lemon-dark backdrop-blur-sm">Sweetest</Badge>
              </div>
              <h3 className="text-3xl font-serif font-bold mb-3">Meyer Lemon</h3>
              <p className="text-slate-600 mb-4">A cross between a lemon and a mandarin orange. They are smaller, rounder, and much sweeter than standard lemons with a thin, edible skin.</p>
              <Separator className="bg-lemon-dark/10" />
            </motion.div>

            <motion.div {...fadeIn} className="group">
              <div className="relative overflow-hidden rounded-3xl mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1596003906949-67221c37965c?q=80&w=1000&auto=format&fit=crop" 
                  alt="Eureka Lemon" 
                  className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <Badge className="absolute top-4 right-4 bg-white/90 text-lemon-dark backdrop-blur-sm">Classic</Badge>
              </div>
              <h3 className="text-3xl font-serif font-bold mb-3">Eureka Lemon</h3>
              <p className="text-slate-600 mb-4">The standard lemon you find in most grocery stores. Known for its thick skin, bright yellow color, and high acidity—perfect for cooking and cleaning.</p>
              <Separator className="bg-lemon-dark/10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Usage Section */}
      <section id="recipes" className="py-24 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-lemon-primary/10 rounded-full blur-3xl" />
          
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-5xl md:text-7xl font-serif font-bold mb-8 leading-tight">Beyond the<br /><span className="text-lemon-primary">Kitchen.</span></h2>
              
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1" className="border-white/10">
                  <AccordionTrigger className="text-xl font-serif hover:text-lemon-primary transition-colors">
                    <div className="flex items-center gap-3">
                      <ChefHat className="w-6 h-6" />
                      Culinary Magic
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-400 text-lg leading-relaxed">
                    Lemons brighten flavors, tenderize meats, and prevent oxidation in fruits like apples and avocados. A squeeze of lemon is often the "missing ingredient" in a dish.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2" className="border-white/10">
                  <AccordionTrigger className="text-xl font-serif hover:text-lemon-primary transition-colors">
                    <div className="flex items-center gap-3">
                      <Zap className="w-6 h-6" />
                      Natural Cleaning
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-400 text-lg leading-relaxed">
                    The high acidity and antibacterial properties make lemon juice an excellent natural cleaner. Use it to remove stains, polish copper, and deodorize your microwave.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3" className="border-white/10">
                  <AccordionTrigger className="text-xl font-serif hover:text-lemon-primary transition-colors">
                    <div className="flex items-center gap-3">
                      <Info className="w-6 h-6" />
                      Aromatherapy
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-400 text-lg leading-relaxed">
                    The scent of lemon is known to improve mood and reduce stress. Lemon essential oil is widely used to promote concentration and mental clarity.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  src="https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?q=80&w=1000&auto=format&fit=crop" 
                  className="rounded-2xl aspect-square object-cover"
                  referrerPolicy="no-referrer"
                />
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  src="https://images.unsplash.com/photo-1523676060187-f55189a71f5e?q=80&w=1000&auto=format&fit=crop" 
                  className="rounded-2xl aspect-square object-cover mt-8"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-lemon-primary rounded-full flex items-center justify-center text-lemon-dark font-serif font-bold text-center p-4 rotate-12 shadow-2xl">
                Zest for Life!
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-lemon-dark/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="flex items-center gap-2">
              <Citrus className="w-8 h-8 text-lemon-primary fill-lemon-primary" />
              <span className="font-serif font-bold text-2xl tracking-tight">Lemonade</span>
            </div>
            <div className="flex gap-8 text-sm font-medium uppercase tracking-widest text-slate-400">
              <a href="#" className="hover:text-lemon-dark transition-colors">Instagram</a>
              <a href="#" className="hover:text-lemon-dark transition-colors">Twitter</a>
              <a href="#" className="hover:text-lemon-dark transition-colors">Pinterest</a>
            </div>
          </div>
          <Separator className="my-10 bg-lemon-dark/5" />
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono uppercase tracking-widest text-slate-400">
            <p>© 2026 Lemonade Exploration. All rights reserved.</p>
            <p>Stay Fresh, Stay Zesty.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
