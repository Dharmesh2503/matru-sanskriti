import { motion } from "framer-motion";
import { toast } from "sonner";

const socialLinks = [
  { name: "WhatsApp", icon: "💬", label: "Share on WhatsApp" },
  { name: "Facebook", icon: "📘", label: "Share on Facebook" },
  { name: "Twitter", icon: "🐦", label: "Share on Twitter" },
  { name: "Instagram", icon: "📸", label: "Share on Instagram" },
];

const SocialShareSection = () => {
  return (
    <section id="social-share" className="py-16 px-6 bg-muted/50 scroll-mt-16">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="font-display text-2xl font-semibold text-foreground mb-2">
            Share This Sacred Knowledge
          </h3>
          <p className="text-muted-foreground font-body text-sm mb-6">
            Help other mothers discover the wisdom of Vedic Sanskars.
          </p>

          <div className="flex justify-center gap-3 flex-wrap">
            {socialLinks.map((link) => (
              <button
                key={link.name}
                className="flex items-center gap-2 px-5 py-3 rounded-xl border border-border bg-card text-foreground font-body text-sm font-medium hover:bg-muted transition-all hover:-translate-y-0.5"
                title={link.label}
                onClick={() => {
                  const url = encodeURIComponent("https://matru-sanskriti.lovable.app");
                  const text = encodeURIComponent("Discover the wisdom of 16 Vedic Sanskars for your pregnancy journey! 🙏");
                  const shareUrls: Record<string, string> = {
                    WhatsApp: `https://wa.me/?text=${text}%20${url}`,
                    Facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
                    Twitter: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
                    Instagram: "",
                  };
                  if (shareUrls[link.name]) {
                    window.open(shareUrls[link.name], "_blank");
                  } else {
                    toast("📸 Link copied!", { description: "Share this on your Instagram story." });
                    navigator.clipboard.writeText("https://matru-sanskriti.lovable.app");
                  }
                }}
              >
                <span className="text-lg">{link.icon}</span>
                {link.name}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SocialShareSection;
