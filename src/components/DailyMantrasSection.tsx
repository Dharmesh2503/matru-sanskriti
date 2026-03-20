import { motion } from "framer-motion";
import mandala from "../assets/mandala.png";

const mantras = [
  {
    title: "Garbha Raksha Mantra",
    sanskrit: "ॐ तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि",
    transliteration: "Om Tatsaviturvarenyam Bhargo Devasya Dhimahi",
    purpose: "Protection of the womb and divine blessings for the unborn.",
    when: "Morning — after sunrise",
  },
  {
    title: "Santana Gopala Mantra",
    sanskrit: "ॐ श्रीं ह्रीं क्लीं ग्लौं देवकीसुत गोविन्द",
    transliteration: "Om Shreem Hreem Kleem Glaum Devakisuta Govinda",
    purpose: "For a healthy, intelligent, and virtuous child.",
    when: "Evening — during Sandhya Kaal",
  },
  {
    title: "Beej Mantra for Peace",
    sanskrit: "ॐ ह्रीं श्रीं क्लीं",
    transliteration: "Om Hreem Shreem Kleem",
    purpose: "Inner peace and emotional balance for the mother.",
    when: "Before sleep — with deep breathing",
  },
  {
    title: "Vishnu Stuti",
    sanskrit: "ॐ नमो भगवते वासुदेवाय",
    transliteration: "Om Namo Bhagavate Vasudevaya",
    purpose: "Divine protection and spiritual growth of the baby.",
    when: "Anytime — 108 repetitions recommended",
  },
];

const DailyMantrasSection = () => {
  return (
    <section id="daily-mantras" className="py-24 px-6 bg-muted/50 scroll-mt-16">
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <img src={mandala} alt="" className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Daily Mantras for Mothers
          </h2>
          <p className="text-muted-foreground font-body max-w-md mx-auto">
            Sacred chants to nurture both mother and child through each stage of pregnancy.
          </p>
        </motion.div>

        <div className="grid gap-5">
          {mantras.map((mantra, index) => (
            <motion.div
              key={index}
              className="card-sacred p-6"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex items-start justify-between flex-wrap gap-2 mb-3">
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {mantra.title}
                </h3>
                <span className="text-xs font-body font-semibold text-saffron bg-lotus-pink-light px-3 py-1 rounded-full">
                  {mantra.when}
                </span>
              </div>

              <div className="bg-muted rounded-lg p-4 mb-3">
                <p className="font-display text-xl text-foreground text-center leading-relaxed mb-1">
                  {mantra.sanskrit}
                </p>
                <p className="font-body text-sm text-muted-foreground text-center italic">
                  {mantra.transliteration}
                </p>
              </div>

              <p className="font-body text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Purpose:</span> {mantra.purpose}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DailyMantrasSection;
