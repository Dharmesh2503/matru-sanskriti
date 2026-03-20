export interface SanskarStage {
  id: number;
  name: string;
  focus: string;
  timelineDesc: string;
  monthOffset: number; // months from pregnancy start for calculation
  isPostBirth: boolean;
  benefits: string;
  detailedVidhi: string;
  info: string;
}

export const sanskarStages: SanskarStage[] = [
  {
    id: 1,
    name: "Punsavan",
    focus: "Physical and mental health of the fetus",
    timelineDesc: "2nd/3rd Month of Pregnancy",
    monthOffset: 2,
    isPostBirth: false,
    benefits: "For the physical and mental health of the fetus.",
    detailedVidhi: "The mother performs a purification bath and wears new clothes. A specific mixture is made from Vat-Shunga (tender sprouts of a Banyan tree). While the husband recites Vedic mantras, he puts a few drops of this juice into the mother's right nostril.",
    info: 'First step in "Garbha Sanskar" to influence traits.',
  },
  {
    id: 2,
    name: "Seemantonayan",
    focus: "Mental peace and brain development",
    timelineDesc: "4th/6th/8th Month of Pregnancy",
    monthOffset: 5,
    isPostBirth: false,
    benefits: "Mother's mental peace and baby's brain development.",
    detailedVidhi: 'Husband uses a Darba grass blade or porcupine quill to part the wife\'s hair from forehead to back. Symbolic of "parting clouds of stress." Fragrant oils and Udumbara garland are used. Ends with music and joyous songs.',
    info: "Vedic ritual to prevent maternal depression.",
  },
  {
    id: 3,
    name: "Jatakarma / Kundali",
    focus: "Intellect and cosmic blueprint",
    timelineDesc: "Immediately at Birth",
    monthOffset: 9,
    isPostBirth: true,
    benefits: "Blessing the newborn with intellect and recording cosmic alignment.",
    detailedVidhi: 'Medha-Janana: Father feeds newborn Ghee and Honey with a gold ring. The Whispering: Father whispers "Vak" into the baby\'s ear 3 times. Kundali: Exact second of first breath is noted for Janma Kundali.',
    info: "First nutrition and spiritual blessing in the physical world.",
  },
  {
    id: 4,
    name: "Namkaran",
    focus: "Identity and Nakshatra",
    timelineDesc: "11th/12th Day after Birth",
    monthOffset: 9,
    isPostBirth: true,
    benefits: "Bestowing identity aligned with celestial energies.",
    detailedVidhi: 'Ceremonial bath after confinement. Father writes the name in Akshata (rice) using a gold stick. Whispers the name into the right ear 3 times: "O child, you are [Name]."',
    info: 'Includes "Secret name" and "Star name" based on Nakshatra.',
  },
  {
    id: 5,
    name: "Nishkraman",
    focus: "Introduction to the 5 elements",
    timelineDesc: "4th Month after Birth",
    monthOffset: 13,
    isPostBirth: true,
    benefits: "First formal exposure to natural celestial light.",
    detailedVidhi: "Area decorated with Swastika. Father/uncle carries baby out as a conch is blown. Baby is turned toward the Sun or Moon. Prayer for protection by the five elements.",
    info: "First formal exposure to natural celestial light.",
  },
  {
    id: 6,
    name: "Annaprashan",
    focus: "Transition to solids",
    timelineDesc: "6th Month after Birth (Boys) / 5th or 7th (Girls)",
    monthOffset: 15,
    isPostBirth: true,
    benefits: "Marking the transition from milk to solid food.",
    detailedVidhi: "Baby sits with maternal uncle. Fed Kheer with a silver spoon. The Choice Ritual: Objects (Book, Pen, Gold, Tool) are placed; the first one touched indicates future inclination.",
    info: "Timed with biological digestive development.",
  },
  {
    id: 7,
    name: "Sapt Chiranjeevi Hawan",
    focus: "Longevity and strength",
    timelineDesc: "1st Birthday",
    monthOffset: 21,
    isPostBirth: true,
    benefits: "Spiritual protection and longevity blessings.",
    detailedVidhi: "Ayushya Homam (Fire ritual) on 1st birthday. 7 heaps of rice represent the Immortals (Hanuman, Vyasa, etc.). Tula-daanam: Child is weighed against grains/sweets for donation.",
    info: "Focuses on spiritual protection and longevity.",
  },
];

export function calculateDates(firstMonthEndDate: Date): { stageId: number; date: Date }[] {
  const startDate = new Date(firstMonthEndDate);
  
  return sanskarStages.map((stage) => {
    const date = new Date(startDate);
    date.setMonth(date.getMonth() + stage.monthOffset - 1);
    
    if (stage.id === 4) {
      // Namkaran: 11 days after birth (month 9)
      const birthDate = new Date(startDate);
      birthDate.setMonth(birthDate.getMonth() + 8);
      date.setTime(birthDate.getTime());
      date.setDate(date.getDate() + 11);
    }
    
    return { stageId: stage.id, date };
  });
}
