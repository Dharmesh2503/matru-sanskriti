import { motion } from "framer-motion";
import { toast } from "sonner";

const ConsultVidwanSection = () => {
  return (
    <section id="consult-vidwan" className="py-24 px-6 scroll-mt-16">
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="card-sacred p-8 md:p-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-5xl mb-4">🙏</div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Consult a Vidwan
          </h2>
          <p className="text-muted-foreground font-body max-w-lg mx-auto mb-8 leading-relaxed">
            Connect with experienced Vedic scholars and priests who can guide you through each
            Sanskar ceremony with personalized attention and authenticity.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            <div className="bg-muted rounded-xl p-5">
              <div className="text-2xl mb-2">📞</div>
              <h4 className="font-display text-sm font-semibold text-foreground mb-1">Phone Consultation</h4>
              <p className="font-body text-xs text-muted-foreground">30-min personalized guidance session</p>
            </div>
            <div className="bg-muted rounded-xl p-5">
              <div className="text-2xl mb-2">🎥</div>
              <h4 className="font-display text-sm font-semibold text-foreground mb-1">Video Call</h4>
              <p className="font-body text-xs text-muted-foreground">Live ceremony demonstration & Q&A</p>
            </div>
            <div className="bg-muted rounded-xl p-5">
              <div className="text-2xl mb-2">🏠</div>
              <h4 className="font-display text-sm font-semibold text-foreground mb-1">Home Visit</h4>
              <p className="font-body text-xs text-muted-foreground">In-person Sanskar ceremony at your home</p>
            </div>
          </div>

          <button
            className="btn-sacred"
            onClick={() => toast("🙏 Consultation booking coming soon!", { description: "We're connecting with Vedic scholars. Stay tuned!" })}
          >
            ✦ Book a Consultation
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default ConsultVidwanSection;
