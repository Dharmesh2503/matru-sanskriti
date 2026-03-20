import mandala from "../assets/mandala.png";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card">
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Brand */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-3">
            <img src={mandala} alt="" className="w-8 h-8 opacity-60" />
            <h3 className="font-display text-2xl font-bold text-gold-gradient">Matru-Sanskriti</h3>
          </div>
          <p className="font-body text-sm text-muted-foreground max-w-sm mx-auto">
            Preserving the ancient wisdom of Vedic Sanskars for modern mothers.
          </p>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h4 className="font-display text-sm font-semibold text-foreground mb-3">Sanskars</h4>
            <ul className="space-y-2">
              <li><a href="#" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">Punsavan</a></li>
              <li><a href="#" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">Seemantonayan</a></li>
              <li><a href="#" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">Jatakarma</a></li>
              <li><a href="#" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">Namkaran</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold text-foreground mb-3">Resources</h4>
            <ul className="space-y-2">
              <li><a href="#" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">Daily Mantras</a></li>
              <li><a href="#" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">Garbha Sanskar</a></li>
              <li><a href="#" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">Vedic Calendar</a></li>
              <li><a href="#" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">Blog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold text-foreground mb-3">Services</h4>
            <ul className="space-y-2">
              <li><a href="#" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">Consult a Vidwan</a></li>
              <li><a href="#" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">Kundali Services</a></li>
              <li><a href="#" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">Puja Booking</a></li>
              <li><a href="#" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">Community</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold text-foreground mb-3">Connect</h4>
            <ul className="space-y-2">
              <li><a href="#" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">About Us</a></li>
              <li><a href="#" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</a></li>
              <li><a href="#" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">Terms of Use</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-muted-foreground">
            © {new Date().getFullYear()} Matru-Sanskriti. All rights reserved.
          </p>
          <p className="font-body text-xs text-muted-foreground italic">
            🙏 सर्वे भवन्तु सुखिनः — May all beings be happy.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
