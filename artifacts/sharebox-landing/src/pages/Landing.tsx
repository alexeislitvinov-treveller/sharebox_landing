import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Menu, X, Search, Handshake, Send, Package, 
  ShoppingBag, Box, Users, Shield, Star, Umbrella, 
  Lock, Bell, MessageCircle, MapPin, CheckCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useJoinWaitlist } from "@workspace/api-client-react";

export default function Landing() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();
  const joinWaitlist = useJoinWaitlist();

  const handleJoinWaitlist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    joinWaitlist.mutate(
      { data: { email } },
      {
        onSuccess: () => {
          setSubmitted(true);
          setEmail("");
          toast({
            title: "You're on the list!",
            description: "We'll let you know when ShareBox launches.",
          });
        },
        onError: () => {
          toast({
            title: "Something went wrong",
            description: "Please try again in a moment.",
            variant: "destructive",
          });
        },
      }
    );
  };

  const scrollTo = (id: string) => {
    setIsMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 100 }
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-primary font-bold text-xl tracking-tight">ShareBox</span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollTo("about")} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">About</button>
              <button onClick={() => scrollTo("how-it-works")} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">How it Works</button>
              <button onClick={() => scrollTo("benefits")} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Benefits</button>
              <button onClick={() => scrollTo("contact")} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Contact</button>
            </div>

            <div className="hidden md:flex items-center space-x-4">
              <Button variant="outline" className="rounded-full text-primary border-primary hover:bg-primary/5">
                See How It Works
              </Button>
              <Button className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => scrollTo("contact")}>
                Join Waitlist
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-foreground p-2">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-border px-4 pt-2 pb-6 space-y-4 shadow-lg">
            <button onClick={() => scrollTo("about")} className="block w-full text-left py-2 text-base font-medium">About</button>
            <button onClick={() => scrollTo("how-it-works")} className="block w-full text-left py-2 text-base font-medium">How it Works</button>
            <button onClick={() => scrollTo("benefits")} className="block w-full text-left py-2 text-base font-medium">Benefits</button>
            <button onClick={() => scrollTo("contact")} className="block w-full text-left py-2 text-base font-medium">Contact</button>
            <div className="pt-4 flex flex-col space-y-3">
              <Button variant="outline" className="w-full rounded-full border-primary text-primary">See How It Works</Button>
              <Button className="w-full rounded-full bg-primary" onClick={() => scrollTo("contact")}>Join Waitlist</Button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <Badge className="bg-accent text-primary hover:bg-accent hover:text-primary mb-6 border-none px-3 py-1 text-sm font-medium">
                Local sharing platform
              </Badge>
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-foreground leading-[1.1] mb-6">
                You don't need to buy it.<br />Just rent it.
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
                Borrow what you need. Earn from what you own. A local sharing platform for smarter, cheaper, more sustainable living.
              </p>
              <div className="flex flex-wrap gap-4 mb-10">
                <Button size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-base h-14 px-8" onClick={() => scrollTo("contact")}>
                  Join Waitlist
                </Button>
                <Button size="lg" variant="outline" className="rounded-full border-primary text-primary hover:bg-primary/5 text-base h-14 px-8">
                  See How It Works
                </Button>
              </div>
              <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-muted-foreground">
                <div className="flex items-center gap-2"><Shield size={16} className="text-primary"/> Verified Users</div>
                <div className="flex items-center gap-2"><Lock size={16} className="text-primary"/> Secure Payments</div>
                <div className="flex items-center gap-2"><Users size={16} className="text-primary"/> Local Community</div>
              </div>
            </motion.div>

            {/* Abstract UI Mockup */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-primary/5 rounded-[3rem] transform rotate-3 blur-2xl"></div>
              <div className="relative bg-white/50 backdrop-blur-sm border border-border rounded-3xl p-6 shadow-2xl">
                
                {/* Mock Search */}
                <div className="bg-white rounded-full flex items-center px-4 py-3 shadow-sm border border-border mb-8">
                  <Search className="text-muted-foreground mr-3" size={20} />
                  <span className="text-muted-foreground text-sm">Search what you want to rent...</span>
                </div>

                <div className="space-y-4">
                  {/* Mock Card 1 */}
                  <div className="bg-white rounded-2xl p-4 shadow-sm border border-border flex items-center gap-4 transform transition-transform hover:-translate-y-1">
                    <div className="w-16 h-16 bg-muted rounded-xl flex items-center justify-center">
                      <Box className="text-muted-foreground" size={24} />
                    </div>
                    <div className="flex-1">
                      <Badge className="bg-secondary text-white hover:bg-secondary border-none text-[10px] mb-1 px-2 py-0.5">OUTDOOR</Badge>
                      <h3 className="font-semibold text-foreground text-sm">Camping Tent (2-person)</h3>
                      <p className="text-sm text-primary font-medium">€10.00/day</p>
                    </div>
                    <Button size="sm" className="rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors">
                      View
                    </Button>
                  </div>

                  {/* Mock Card 2 */}
                  <div className="bg-white rounded-2xl p-4 shadow-sm border border-border flex items-center gap-4 transform transition-transform hover:-translate-y-1 ml-6">
                    <div className="w-16 h-16 bg-muted rounded-xl flex items-center justify-center">
                      <Box className="text-muted-foreground" size={24} />
                    </div>
                    <div className="flex-1">
                      <Badge className="bg-secondary text-white hover:bg-secondary border-none text-[10px] mb-1 px-2 py-0.5">TOOLS</Badge>
                      <h3 className="font-semibold text-foreground text-sm">Power Drill Set</h3>
                      <p className="text-sm text-primary font-medium">€15.00/day</p>
                    </div>
                    <Button size="sm" className="rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors">
                      View
                    </Button>
                  </div>

                  {/* Mock Request Card */}
                  <div className="bg-accent rounded-2xl p-5 shadow-sm border border-primary/20 transform transition-transform hover:-translate-y-1 mt-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                        <Send size={14} />
                      </div>
                      <span className="text-sm font-semibold text-primary">Request posted</span>
                    </div>
                    <h3 className="font-semibold text-foreground mb-1">Looking for a projector for this weekend!</h3>
                    <p className="text-sm text-muted-foreground mb-3">Needed from Friday to Sunday. Anyone have one they're not using?</p>
                    <Button size="sm" className="w-full rounded-full bg-white text-primary border border-primary hover:bg-primary/5">
                      Respond →
                    </Button>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="about" className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">So much owned, so little shared</h2>
            <p className="text-lg text-muted-foreground">
              Millions of useful items sit unused in homes while others nearby need them for a day, a weekend, or a project. ShareBox makes local access easy.
            </p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-3 gap-8"
          >
            <motion.div variants={itemVariants}>
              <Card className="border-border shadow-sm h-full hover:shadow-md transition-shadow">
                <CardContent className="p-8 text-center flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mb-6">
                    <ShoppingBag className="text-primary" size={28} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Buying for one-time use is expensive</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">Why buy a €150 tool you'll only use once when you can rent it for €10 from a neighbor?</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card className="border-border shadow-sm h-full hover:shadow-md transition-shadow">
                <CardContent className="p-8 text-center flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mb-6">
                    <Box className="text-primary" size={28} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Useful items collect dust in storage</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">Turn your idle items into a passive income stream while helping your local community.</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card className="border-border shadow-sm h-full hover:shadow-md transition-shadow">
                <CardContent className="p-8 text-center flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mb-6">
                    <Users className="text-primary" size={28} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">No simple way to borrow from neighbors</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">We provide the trust, payments, and structure so sharing locally is secure and effortless.</p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">How ShareBox works</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              { num: "01", icon: Search, title: "Search nearby items", desc: "Find what you need within your local community." },
              { num: "02", icon: Handshake, title: "Borrow or rent", desc: "Securely book items from verified users." },
              { num: "03", icon: Send, title: "Post a request", desc: "Can't find it? Ask the community." },
              { num: "04", icon: Package, title: "Pick up & use", desc: "Get the item, use it, and return it safely." }
            ].map((step, i) => (
              <div key={i} className="relative flex flex-col items-center text-center group">
                <div className="absolute -top-4 -left-4 text-6xl font-bold text-accent opacity-50 z-0 transition-transform group-hover:scale-110">{step.num}</div>
                <div className="w-20 h-20 rounded-2xl bg-white border border-border shadow-sm flex items-center justify-center mb-6 z-10">
                  <step.icon className="text-primary" size={32} />
                </div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-accent rounded-2xl p-8 max-w-4xl mx-auto text-center border border-primary/20">
            <p className="text-lg md:text-xl font-medium text-primary-foreground/90 text-primary">
              Can't find what you need? Post a request and nearby users will respond with offers.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Why people love ShareBox</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: "Save money", desc: "Stop buying things you use once. Renting is a fraction of the cost." },
              { title: "Earn from idle items", desc: "Turn your unused stuff into a reliable side income." },
              { title: "Access over ownership", desc: "Get exactly what you need, exactly when you need it." },
              { title: "Reduce waste", desc: "Less overconsumption means a more sustainable planet for everyone." }
            ].map((benefit, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 border border-border shadow-sm flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-accent flex-shrink-0 flex items-center justify-center mt-1">
                  <Star className="text-primary" size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Safety */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Built for trust</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-12">
            {[
              { icon: Shield, title: "Verified users", desc: "ID verification for peace of mind" },
              { icon: Star, title: "Ratings & reviews", desc: "Community-driven accountability" },
              { icon: Umbrella, title: "Insurance options", desc: "Protection for valuable items" },
              { icon: Lock, title: "Secure data handling", desc: "Your privacy is our priority" },
              { icon: Bell, title: "Smart notifications", desc: "Stay updated on your rentals" },
              { icon: MessageCircle, title: "Customer support", desc: "We're here when you need us" }
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center mb-4">
                  <feature.icon className="text-primary" size={24} />
                </div>
                <h3 className="text-lg font-semibold mb-1">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Visual */}
      <section className="py-24 bg-card overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Made for local communities</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-16">
            ShareBox connects neighbors, households, and small local businesses into one trusted sharing network.
          </p>

          <div className="relative w-full max-w-4xl mx-auto h-[400px] bg-white rounded-3xl border border-border shadow-sm flex flex-col items-center justify-center p-8">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at center, var(--color-primary) 2px, transparent 2px)', backgroundSize: '40px 40px' }}></div>
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="relative flex justify-center items-center mb-8">
                <div className="absolute w-32 h-32 bg-primary/20 rounded-full animate-ping"></div>
                <div className="absolute w-24 h-24 bg-primary/40 rounded-full animate-pulse"></div>
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center z-10 shadow-lg shadow-primary/30 text-white">
                  <MapPin size={32} />
                </div>
              </div>
              
              <Badge className="bg-white text-foreground border border-border px-4 py-2 text-sm font-medium shadow-sm mb-8">
                Tallinn, Estonia
              </Badge>

              <div className="grid grid-cols-3 gap-8 w-full max-w-2xl mt-4">
                <div>
                  <div className="text-3xl font-bold text-primary mb-1">50+</div>
                  <div className="text-sm font-medium text-muted-foreground">Local neighborhoods</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-1">1000s</div>
                  <div className="text-sm font-medium text-muted-foreground">Everyday items</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-1">100%</div>
                  <div className="text-sm font-medium text-muted-foreground">Trusted sharing</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-24 bg-accent relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/5"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-foreground">Ready to share more and waste less?</h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            Join the early community and follow ShareBox as we launch. Be the first to know when we open in your area.
          </p>
          
          {submitted ? (
            <div className="max-w-md mx-auto flex items-center justify-center gap-3 mb-6 bg-white/60 rounded-full px-8 py-4 text-primary font-medium text-base" data-testid="waitlist-success">
              <CheckCircle className="w-5 h-5" />
              You're on the list! We'll be in touch soon.
            </div>
          ) : (
            <form onSubmit={handleJoinWaitlist} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3 mb-6">
              <Input 
                type="email" 
                placeholder="Enter your email address" 
                className="h-14 bg-white border-white/20 text-base focus-visible:ring-primary rounded-full px-6"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                data-testid="input-waitlist-email"
              />
              <Button 
                type="submit" 
                size="lg" 
                className="h-14 rounded-full bg-primary text-white hover:bg-primary/90 px-8 text-base shrink-0"
                disabled={joinWaitlist.isPending}
                data-testid="button-join-waitlist"
              >
                {joinWaitlist.isPending ? "Joining..." : "Join Waitlist"}
              </Button>
            </form>
          )}
          
          <a href="#" className="text-sm font-medium text-primary hover:underline underline-offset-4">
            Contact Us
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-6">
            <div className="flex flex-col items-center md:items-start">
              <span className="text-primary font-bold text-2xl tracking-tight mb-2">ShareBox</span>
              <span className="text-sm text-muted-foreground">Share more. Waste less.</span>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6">
              <button onClick={() => scrollTo("about")} className="text-sm font-medium text-muted-foreground hover:text-foreground">About</button>
              <button onClick={() => scrollTo("how-it-works")} className="text-sm font-medium text-muted-foreground hover:text-foreground">How it Works</button>
              <button onClick={() => scrollTo("benefits")} className="text-sm font-medium text-muted-foreground hover:text-foreground">Benefits</button>
            </div>
            
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors">
                <span className="sr-only">Twitter</span>
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors">
                <span className="sr-only">LinkedIn</span>
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors">
                <span className="sr-only">Instagram</span>
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
            </div>
          </div>
          <div className="pt-8 border-t border-border text-center md:text-left">
            <p className="text-sm text-muted-foreground">© 2026 ShareBox. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}