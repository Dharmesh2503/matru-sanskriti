import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import heroBg from "../assets/hero-bg.png";
import mandala from "../assets/mandala.png";
import logo1 from "../assets/logo1.jpeg";

interface HeroSectionProps {
  onSubmit: (data: { name: string; city: string; date: string }) => void;
}

const HeroSection = ({ onSubmit }: HeroSectionProps) => {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && city && date) {
      onSubmit({ name, city, date });
      toast("✦ Generating your sacred plan...", { description: 'Personalized for ${name} from ${city}'});
    }
  };

  return (

    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Logo */}
  <div className="absolute top-6 left-6 z-20">
    <img
      src= {logo1}
      alt="Logo"
      className="h-12 md:h-14 lg:h-16 object-contain"
    />
  </div>
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt=""
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      </div>

      {/* Floating mandala */}
      <motion.img
        src={mandala}
        alt=""
        className="absolute top-10 right-10 w-32 h-32 opacity-15 hidden md:block"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 0.15, scale: 1, rotate: 360 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], rotate: { repeat: Infinity, duration: 20, ease: "linear" } }}
      />
      <motion.img
        src={mandala}
        alt=""
        className="absolute bottom-20 left-10 w-24 h-24 opacity-10 hidden md:block"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 0.1, scale: 1, rotate: -360 }}
        transition={{ duration: 1.5, delay: 0.3, ease: [0.16, 1, 0.3, 1], rotate: { repeat: Infinity, duration: 20, ease: "linear" } }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-xl mx-auto px-6 py-24">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            className="inline-block mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <img src={mandala} alt="Sacred Mandala" className="w-20 h-20 mx-auto opacity-80" />
          </motion.div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
            <span className="text-gold-gradient">Awaken the Divine</span>
            <br />
            <span className="text-foreground">within your Womb</span>
          </h1>
          <p className="font-body text-lg text-muted-foreground max-w-md mx-auto leading-relaxed">
            A personalized journey through the 16 Sanskars, tailored to your unique pregnancy timeline.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          className="card-sacred p-8 space-y-5"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <label className="block font-display text-sm font-medium text-foreground mb-2">
              Your Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              required
              className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all font-body"
            />
          </div>

          <div>
            <label className="block font-display text-sm font-medium text-foreground mb-2">
              City
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter your city"
              required
              className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all font-body"
            />
          </div>

          <div>
            <label className="block font-display text-sm font-medium text-foreground mb-2">
              Pregnancy First Month End Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all font-body"
            />
          </div>

          <button
            type="submit"
            className="btn-sacred w-full mt-4"
          >
            ✦ Generate My Sacred Plan
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default HeroSection;
