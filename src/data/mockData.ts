import { Product, Category, Concern, Routine, Ingredient, Bundle, Review, Article } from "../types";

export const categories: Category[] = [
  {
    id: "pain-relief",
    name: "Pain Relief",
    benefit: "Fast-acting comfort for joint stiffness and backache",
    image: "https://images.unsplash.com/photo-1721403396830-d290f04c08a4?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: "sleep-routine",
    name: "Sleep Routine",
    benefit: "Calm the sensory system to encourage deep nocturnal rest",
    image: "https://images.unsplash.com/photo-1677511255825-78533743b356?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: "muscle-care",
    name: "Muscle Care",
    benefit: "Epsom and magnesium recovery for tired tissues",
    image: "https://images.unsplash.com/photo-1566958769312-82cef41d19ef?q=80&w=578&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: "skin-health",
    name: "Skin Health",
    benefit: "Nourishing, dermatologically gentle cellular hydration",
    image: "https://plus.unsplash.com/premium_photo-1661493906453-76a234c1c850?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: "nasal-comfort",
    name: "Nasal Comfort",
    benefit: "Clean, non-habit forming herbal inhalation support",
    image: "https://images.unsplash.com/photo-1765726951362-df46f5a74cdf?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: "body-care",
    name: "Body Care",
    benefit: "Therapeutic body washes and botanical oils",
    image: "https://images.unsplash.com/photo-1760860992928-221d73c4c0cc?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dp"
  }
];

export const concerns: Concern[] = [
  {
    id: "pain-stiffness",
    name: "Pain & Body Discomfort",
    description: "Daily muscle spasms, joint stiffness, and back strain.",
    productCount: 3,
    image: "https://images.unsplash.com/photo-1704305861425-8683b791e638?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: "better-sleep",
    name: "Sleep & Relaxation",
    description: "Difficulty winding down, light sleep, and evening tension.",
    productCount: 2,
    image: "https://images.unsplash.com/photo-1745564989523-4aedb703f5c0?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: "muscle-fatigue",
    name: "Muscle Fatigue",
    description: "Post-workout soreness, heavy legs, and sports recovery.",
    productCount: 3,
    image: "https://images.unsplash.com/photo-1782514363242-120316ab1684?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: "nasal-head",
    name: "Nasal & Head Comfort",
    description: "Congestion, dry airways, and seasonal environmental irritants.",
    productCount: 2,
    image: "https://plus.unsplash.com/premium_photo-1661490890132-ad095c334e85?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: "dry-sensitive-skin",
    name: "Dryness & Skin Health",
    description: "Itchiness, weakened skin barrier, and general dehydration.",
    productCount: 2,
    image: "https://images.unsplash.com/photo-1773187973415-2c85a99aaa82?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: "daily-recovery",
    name: "Daily Recovery",
    description: "Ongoing wellness rituals for physical vitality and active stamina.",
    productCount: 2,
    image: "https://images.unsplash.com/photo-1670201202961-dce15b9e6939?q=80&w=629&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dp"
  }
];

export const routines: Routine[] = [
  {
    id: "morning-wellness",
    name: "Morning Wellness",
    description: "Activate your senses and prepare joints for a productive day of fluid motion.",
    timeOfDay: "Morning",
    startingPrice: 499,
    image: "https://images.unsplash.com/photo-1629198716082-b92910910a59?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    associatedProductIds: ["mag-pain-spray", "nasal-relief-inhaler"]
  },
  {
    id: "workday-comfort",
    name: "Workday Comfort",
    description: "Counteract desk stiffness, screen fatigue, and postural neck tension.",
    timeOfDay: "Afternoon",
    startingPrice: 349,
    image: "https://images.unsplash.com/photo-1670201202773-2f2904f17725?q=80&w=625&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    associatedProductIds: ["joint-rollon", "nasal-relief-inhaler"]
  },
  {
    id: "post-workout",
    name: "Post-Workout Recovery",
    description: "Flush lactic acid and soothe over-exerted muscle groups efficiently.",
    timeOfDay: "Anytime",
    startingPrice: 599,
    image: "https://images.unsplash.com/photo-1710839359629-353f10995dac?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    associatedProductIds: ["epsom-muscle-soak", "mag-pain-spray", "recovery-patch"]
  },
  {
    id: "evening-relaxation",
    name: "Evening Relaxation",
    description: "Unwind from sensory overstimulation and enjoy physical grounding.",
    timeOfDay: "Evening",
    startingPrice: 499,
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=600&auto=format&fit=crop",
    associatedProductIds: ["calm-oat-wash", "mag-sleep-lotion"]
  },
  {
    id: "better-sleep-routine",
    name: "Better Sleep Routine",
    description: "The ultimate preparation sequence for deep, uninterrupted nocturnal rejuvenation.",
    timeOfDay: "Night",
    startingPrice: 399,
    image: "https://images.unsplash.com/photo-1760488029475-41ff1eaa904b?q=80&w=560&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    associatedProductIds: ["mag-sleep-lotion", "lavender-pillow-spray"]
  },
  {
    id: "travel-essentials",
    name: "Travel Essentials",
    description: "Keep congestion and jet-lag stiffness at bay during high-velocity commutes.",
    timeOfDay: "On-the-go",
    startingPrice: 349,
    image: "https://images.unsplash.com/photo-1746227638992-50b1e1e0d96b?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    associatedProductIds: ["nasal-relief-inhaler", "joint-rollon"]
  }
];

export const ingredients: Ingredient[] = [
  {
    id: "magnesium",
    name: "Magnesium",
    primaryBenefit: "Rapid cellular muscle relaxation and neurological calming.",
    suitableRoutine: "Evening & Post-Workout",
    image: "https://images.unsplash.com/photo-1680063122329-69ef93b72c53?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: "epsom-salt",
    name: "Epsom Salt",
    primaryBenefit: "Soothes muscular fatigue, pulls toxins, and decreases swelling.",
    suitableRoutine: "Post-Workout Recovery",
    image: "https://images.unsplash.com/photo-1655029635663-aac10b088cd1?q=80&w=535&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: "lavender",
    name: "Lavender",
    primaryBenefit: "Proven sensory aromatherapy to reduce cortisol and pulse rate.",
    suitableRoutine: "Bedtime Preparation",
    image: "https://plus.unsplash.com/premium_photo-1661507203232-bc18578f87b3?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: "eucalyptus",
    name: "Eucalyptus",
    primaryBenefit: "Clears bronchial pathways and promotes expansive breathing.",
    suitableRoutine: "Morning & Travel Care",
    image: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?q=80&w=400&auto=format&fit=crophttps://images.unsplash.com/photo-1752398760609-e4be4e766ecb?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: "peppermint",
    name: "Peppermint",
    primaryBenefit: "Slight cooling effect to block nociceptive pain signals.",
    suitableRoutine: "Desk Stretch & Relief",
    image: "https://images.unsplash.com/photo-1765882155864-c21b8587452c?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: "colloidal-oat",
    name: "Colloidal Oats",
    primaryBenefit: "Form a defensive moisture barrier to soothe reactive skin.",
    suitableRoutine: "Daily Shower Wellness",
    image: "https://plus.unsplash.com/premium_photo-1764757496401-ccd9308bfe9a?q=80&w=566&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: "niacinamide",
    name: "Niacinamide",
    primaryBenefit: "Boosts ceramide synthesis and evens modern skin stress marks.",
    suitableRoutine: "Morning & Night Care",
    image: "https://images.unsplash.com/photo-1783806706119-58cc39f90ff4?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: "herbal-actives",
    name: "Herbal Actives",
    primaryBenefit: "Time-tested biological extracts for non-sterile holistic relief.",
    suitableRoutine: "Anytime Comfort",
    image: "https://images.unsplash.com/photo-1746904821920-ce4bae10e737?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }
];

export const products: Product[] = [
  {
    id: "mag-pain-spray",
    name: "Magnesium Active Pain Spray",
    benefitStatement: "Instant cooling and deep-penetrating muscular pain relief",
    keyIngredient: "Magnesium & Peppermint",
    concernId: "pain-stiffness",
    concernName: "Pain & Body Discomfort",
    routineId: "morning-wellness",
    category: "Sprays",
    sellingPrice: 499,
    mrp: 599,
    discountPercentage: 17,
    rating: 4.8,
    reviewCount: 342,
    primaryImage: "https://plus.unsplash.com/premium_photo-1661507198565-6321763d5787?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alternateImage: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?q=80&w=600&auto=format&fit=crop",
    badge: "Best Seller",
    sizes: ["100ml", "200ml"],
    isSoldOut: false,
    ingredients: ["Pure Magnesium Chloride (31%)", "Menthol", "Peppermint Essential Oil", "Eucalyptus Leaf Oil", "Aqua"],
    description: "Our high-potency transdermal spray delivers pure elemental magnesium directly through the skin barrier, bypassing gastrointestinal transit for ultra-fast muscle relaxation and joint comfort. Infused with natural peppermint oil to offer an immediate cooling sensation.",
    howToUse: [
      "Spray 4-5 times directly onto the affected area (knees, back, shoulders).",
      "Gently massage into the skin until fully absorbed.",
      "A slight, temporary tingling sensation is normal, indicating cellular absorption of magnesium."
    ],
    features: ["Rapid Transdermal Absorption", "Non-Greasy & Easy Spray-On", "100% Drug-Free", "No Synthetics"],
    whySuitable: "Transdermal delivery is clinically evaluated to elevate local magnesium levels much faster than oral pills, blocking spasm pathways instantly."
  },
  {
    id: "mag-sleep-lotion",
    name: "Deep Sleep Magnesium Lotion",
    benefitStatement: "Restores local mineral levels while inducing a state of deep bedtime calm",
    keyIngredient: "Magnesium & Lavender",
    concernId: "better-sleep",
    concernName: "Sleep & Relaxation",
    routineId: "better-sleep-routine",
    category: "Lotions",
    sellingPrice: 549,
    mrp: 649,
    discountPercentage: 15,
    rating: 4.9,
    reviewCount: 412,
    primaryImage: "https://images.unsplash.com/photo-1773567844398-debd18f215b4?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alternateImage: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=600&auto=format&fit=crop",
    badge: "Trending",
    sizes: ["150g", "300g"],
    isSoldOut: false,
    ingredients: ["Zechstein Magnesium Chloride", "French Lavender Oil", "Shea Butter", "Chamomile Extract", "Sweet Almond Oil"],
    description: "A luxurious nourishing lotion designed to be massaged into your legs, shoulders, and chest as part of your evening wind-down routine. Formulated with authentic lavender aromatherapeutic actives to ease mind-racing, while biological magnesium eases physical micro-twitches.",
    howToUse: [
      "Apply a generous dollop onto the calves, feet, or shoulders 30 minutes before bed.",
      "Inhale the relaxing lavender aroma deeply during application.",
      "Safe for daily use."
    ],
    features: ["Promotes Deep REM Sleep", "Deeply Hydrating Shea Butter Base", "Calming Lavender & Chamomile", "Dermatologically Evaluated"],
    whySuitable: "Magnesium acts as an agonist for GABA receptors, which quiet down the nervous system, preparing the body for deep, rejuvenating sleep."
  },
  {
    id: "joint-rollon",
    name: "Active Joint Relief Roll-On",
    benefitStatement: "Targeted, pocket-sized cold-hot therapy for office and desk stiffness",
    keyIngredient: "Herbal Actives & Peppermint",
    concernId: "pain-stiffness",
    concernName: "Pain & Body Discomfort",
    routineId: "workday-comfort",
    category: "Oils",
    sellingPrice: 349,
    mrp: 399,
    discountPercentage: 12,
    rating: 4.7,
    reviewCount: 189,
    primaryImage: "https://images.unsplash.com/photo-1782506905834-b1a90c245c11?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alternateImage: "https://images.unsplash.com/photo-1608248597481-496100c8c836?q=80&w=600&auto=format&fit=crop",
    badge: "",
    sizes: ["50ml"],
    isSoldOut: false,
    ingredients: ["Wintergreen Oil", "Eucalyptus Essential Oil", "Camphor", "Menthol Crystals", "Sesame Oil Carrier"],
    description: "A highly convenient, mess-free roll-on that glides effortlessly onto stiff necks, sore wrists, and aching lower backs. Features a dual-action thermogenic sensation that feels cool at first, then shifts into a deep, comforting warmth to encourage local circulation.",
    howToUse: [
      "Roll gently over neck, shoulders, wrists, or knees.",
      "Do not rub in with fingers—the roll-on applicator does the work.",
      "Apply 3-4 times daily as required."
    ],
    features: ["Hands-Free Gliding", "No Sticky Residue", "Perfect for Travel & Desk", "Intense Heating Relief"],
    whySuitable: "Camphor and wintergreen initiate gentle vasodilation, flushing metabolic waste from congested deskbound joints and bringing fresh oxygen."
  },
  {
    id: "epsom-muscle-soak",
    name: "Pure Epsom Muscle Recovery Soak",
    benefitStatement: "Mineral-rich therapeutic salts to dissolve tension and muscle exhaustion",
    keyIngredient: "Epsom Salt & Eucalyptus",
    concernId: "muscle-fatigue",
    concernName: "Muscle Fatigue",
    routineId: "post-workout",
    category: "Oils",
    sellingPrice: 599,
    mrp: 699,
    discountPercentage: 14,
    rating: 4.9,
    reviewCount: 228,
    primaryImage: "https://images.unsplash.com/photo-1774772569470-b41fadf7eb55?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alternateImage: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=600&auto=format&fit=crop",
    badge: "Best Seller",
    sizes: ["500g", "1kg"],
    isSoldOut: false,
    ingredients: ["Pharmaceutical-Grade Magnesium Sulfate (Epsom Salt)", "Eucalyptus Globulus Leaf Oil", "Peppermint Leaf Oil", "Sodium Bicarbonate"],
    description: "Premium, food-grade Epsom salt harvested to guarantee the highest magnesium density. Infused with refreshing eucalyptus and peppermint essential oils to clear the respiratory tract while the warm bath relaxes sore limbs.",
    howToUse: [
      "Add 2 cups of Epsom salt to a warm, running bath.",
      "Alternatively, add 1/2 cup to a basin of warm water for a relaxing foot soak.",
      "Soak for at least 20 minutes to allow mineral transdermal exchange."
    ],
    features: ["100% Pure USP Salt", "Clears Stuffy Airways", "Decongests Heavy Limbs", "Subtle Fresh Aroma"],
    whySuitable: "Magnesium sulfate ions are absorbed transdermally to assist in ATP cellular energy synthesis, accelerating athletic recovery."
  },
  {
    id: "recovery-patch",
    name: "Active Gel Recovery Patches",
    benefitStatement: "Continuous 8-hour relief for focal back and shoulder spasms",
    keyIngredient: "Herbal Actives",
    concernId: "muscle-fatigue",
    concernName: "Muscle Fatigue",
    routineId: "post-workout",
    category: "Patches",
    sellingPrice: 399,
    mrp: 499,
    discountPercentage: 20,
    rating: 4.6,
    reviewCount: 95,
    primaryImage: "https://images.unsplash.com/photo-1773489805766-ba4bd17eaca7?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alternateImage: "https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=600&auto=format&fit=crop",
    badge: "New",
    sizes: ["5 Patches", "10 Patches"],
    isSoldOut: false,
    ingredients: ["Capsaicin (0.025%)", "Menthol (5%)", "Methyl Salicylate", "Hydrogel Adhesive"],
    description: "Breathable hydrogel patches that contour smoothly to your body's curves. Utilizing advanced slow-release technology, they deliver targeted botanical analgesics continuously for up to eight hours.",
    howToUse: [
      "Clean and dry the affected area.",
      "Peel off the protective backing and apply the adhesive side directly to skin.",
      "Wear for up to 8 hours. Do not apply more than 1 patch daily to the same spot."
    ],
    features: ["Continuous 8-Hour Delivery", "Hydrogel Second-Skin Comfort", "Sweat-Resistant Grip", "Discreet & Unscented Under Clothes"],
    whySuitable: "Hydrogel locks in moisture, opening pores for deep capsicum infusion to inhibit Substance-P pain neurotransmitters over an extended cycle."
  },
  {
    id: "nasal-relief-inhaler",
    name: "Eucalyptus Sinus Relief Inhaler",
    benefitStatement: "Clear, non-habit forming respiratory comfort in a compact stick",
    keyIngredient: "Eucalyptus & Peppermint",
    concernId: "nasal-head",
    concernName: "Nasal & Head Comfort",
    routineId: "morning-wellness",
    category: "Inhalers",
    sellingPrice: 199,
    mrp: 249,
    discountPercentage: 20,
    rating: 4.8,
    reviewCount: 156,
    primaryImage: "https://images.unsplash.com/photo-1777730611102-766b6e5ec3cd?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alternateImage: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?q=80&w=600&auto=format&fit=crop",
    badge: "New",
    sizes: ["Single Pack", "Double Pack"],
    isSoldOut: false,
    ingredients: ["Menthol Crystals", "Eucalyptus Essential Oil", "Pine Needle Oil", "Camphor Crystals"],
    description: "Say goodbye to stuffed noses and heavy heads caused by pollution or air-conditioned environments. A single inhalation of our herbal compound stimulates sensory cold receptors in the nasal mucosa, offering immediate clarity.",
    howToUse: [
      "Hold the inhaler close to one nostril, closing the other with your finger.",
      "Inhale deeply, then swap nostrils.",
      "Recap tightly after use to prevent essential oil evaporation."
    ],
    features: ["100% Drug-Free Formula", "No rebound congestion", "Instantly clears heavy head", "Ultra-light travel stick"],
    whySuitable: "Natural eucalyptus and pine volatile oils contain terpinoids which act as safe, mild, non-constrictive mucolytics."
  },
  {
    id: "calm-oat-wash",
    name: "Calming Colloidal Oat Body Wash",
    benefitStatement: "Gentle barrier-repairing wash that hydrates while removing impurities",
    keyIngredient: "Oats",
    concernId: "dry-sensitive-skin",
    concernName: "Dryness & Skin Health",
    routineId: "evening-relaxation",
    category: "Body Wash",
    sellingPrice: 449,
    mrp: 549,
    discountPercentage: 18,
    rating: 4.7,
    reviewCount: 112,
    primaryImage: "https://images.unsplash.com/photo-1782687529451-502c24091a0c?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alternateImage: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=600&auto=format&fit=crop",
    badge: "Trending",
    sizes: ["250ml", "500ml"],
    isSoldOut: false,
    ingredients: ["Colloidal Oat Flour (2%)", "Niacinamide (1%)", "Glycerin", "Coco-Glucoside (Gentle Surfactant)", "Allantoin"],
    description: "Soothe ultra-dry and eczema-prone skin with our non-stripping, milky body wash. Carefully formulated with ultra-fine colloidal oat powder that locks in hydration, calming the itch-scratch cycle and safeguarding the natural lipid barrier.",
    howToUse: [
      "Pump onto wet hands or a soft washcloth.",
      "Massage gently over the body in circular motions.",
      "Rinse with lukewarm water. Pat dry rather than rubbing aggressively."
    ],
    features: ["pH Balanced (5.5)", "Soap-Free & Sulfate-Free", "Rich in Beta-Glucans", "Safe for All Skin Types"],
    whySuitable: "Colloidal oat powder forms a light, occlusive protein mesh that locks water molecules on the skin surface, relieving irritation."
  },
  {
    id: "lavender-pillow-spray",
    name: "Aromatherapy Lavender Pillow Spray",
    benefitStatement: "Clinically proven herbal extracts to signal sleep readiness to the brain",
    keyIngredient: "Lavender & Eucalyptus",
    concernId: "better-sleep",
    concernName: "Sleep & Relaxation",
    routineId: "better-sleep-routine",
    category: "Sprays",
    sellingPrice: 399,
    mrp: 499,
    discountPercentage: 20,
    rating: 4.8,
    reviewCount: 174,
    primaryImage: "https://images.unsplash.com/photo-1688380365222-65ebda76e1b4?q=80&w=526&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alternateImage: "https://images.unsplash.com/photo-1511295742364-927d44ffca12?q=80&w=600&auto=format&fit=crop",
    badge: "New",
    sizes: ["100ml"],
    isSoldOut: true, // We will make one product sold out to show the Notify Me option!
    ingredients: ["Lavandula Angustifolia (Lavender) Oil", "Vetiver Root Oil", "Roman Chamomile Flower Oil", "Purified Water Base"],
    description: "Calm an over-activated workspace mind instantly. Spraying this unique biological blend on your linens slow-releases natural linalool molecules, lowering heart rate and preparing your somatic sensory networks for restoration.",
    howToUse: [
      "Mist lightly onto your pillow and bedsheets from a distance of 12 inches.",
      "Allow 2 minutes for the mist to settle before lying down.",
      "Breathe deeply through your nose to trigger calming sleep receptors."
    ],
    features: ["Zero Synthetic Fragrance", "Stain-Free Formulation", "Soothes Autonomic Reflexes", "Linalool Rich Vetiver Blend"],
    whySuitable: "Linalool molecules in high-purity lavender oil pass into olfactory receptors, decreasing physical anxiety signals."
  }
];

export const bundles: Bundle[] = [
  {
    id: "bundle-pain-essentials",
    name: "Pain Relief Essentials Trio",
    benefit: "Dual-sensory physical comfort: target-site warmth, spray cooling, and desk roll-on comfort",
    productIds: ["mag-pain-spray", "joint-rollon", "epsom-muscle-soak"],
    individualTotal: 1447,
    bundlePrice: 1199,
    savings: 248,
    image: "https://images.unsplash.com/photo-1629198745421-a7b409ca6d6e?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: "bundle-better-sleep",
    name: "Deep Sleep Bedtime Kit",
    benefit: "Synergistic mineral absorption and calming aromatherapy for sound REM cycles",
    productIds: ["mag-sleep-lotion", "lavender-pillow-spray"],
    individualTotal: 948,
    bundlePrice: 799,
    savings: 149,
    image: "https://images.unsplash.com/photo-1783017277390-1549847908db?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: "bundle-muscle-recovery",
    name: "Athletic Muscle Recovery Routine",
    benefit: "Accelerate recovery: epsom thermal soak, high-intensity transdermal spray, and active patches",
    productIds: ["epsom-muscle-soak", "mag-pain-spray", "recovery-patch"],
    individualTotal: 1497,
    bundlePrice: 1249,
    savings: 248,
    image: "https://plus.unsplash.com/premium_photo-1677191563544-472e93e66418?q=80&w=626&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: "bundle-travel-kit",
    name: "Active Travel Comfort Pack",
    benefit: "Combat stiff seating, dry travel air, and pressure-induced congestion instantly",
    productIds: ["nasal-relief-inhaler", "joint-rollon"],
    individualTotal: 548,
    bundlePrice: 449,
    savings: 99,
    image: "https://images.unsplash.com/photo-1749856727296-481414df24e5?q=80&w=573&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }
];

export const reviews: Review[] = [
  {
    id: "rev-1",
    customerName: "Rohan Sharma",
    city: "Mumbai",
    rating: 5,
    title: "Incredible Relief for Desk Backache!",
    testimonial: "I spend 10+ hours in front of a laptop and developed severe lower back stiffness. The Magnesium Active Pain Spray worked within minutes. It's not greasy at all, and the cool peppermint scent feels wonderful during long calls.",
    concern: "Pain & Body Discomfort",
    productUsedId: "mag-pain-spray",
    productUsedName: "Magnesium Active Pain Spray",
    usageDuration: "3 Weeks",
    avatar: "RS"
  },
  {
    id: "rev-2",
    customerName: "Anjali Patel",
    city: "Delhi",
    rating: 5,
    title: "Finally, actual sleep!",
    testimonial: "I had a habit of staring at my phone and waking up multiple times. Since massaging the Magnesium Sleep Lotion on my calves and spraying the lavender mist on my pillows, my sleep trackers show deep rest. Truly a godsend.",
    concern: "Sleep & Relaxation",
    productUsedId: "mag-sleep-lotion",
    productUsedName: "Deep Sleep Magnesium Lotion",
    usageDuration: "1 Month",
    avatar: "AP"
  },
  {
    id: "rev-3",
    customerName: "Vikram Malhotra",
    city: "Bengaluru",
    rating: 5,
    title: "Essential for post-marathon recovery",
    testimonial: "Epsom Muscle Recovery Soak completely resets my heavy calf muscles after long run days. The eucalyptus aroma clears my chest instantly too. Absolute gym bag staple.",
    concern: "Muscle Fatigue",
    productUsedId: "epsom-muscle-soak",
    productUsedName: "Pure Epsom Muscle Recovery Soak",
    usageDuration: "2 Months",
    avatar: "VM"
  }
];

export const articles: Article[] = [
  {
    id: "art-1",
    title: "Why Transdermal Magnesium Eases Spasms Faster Than Pills",
    expertName: "Dr. Sandeep Nair",
    expertQualification: "MD, Sports Physiotherapy",
    readingTime: "4 mins read",
    thumbnail: "https://images.unsplash.com/photo-1772442934379-21275cb79134?q=80&w=575&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    excerpt: "Discover the science of biological mineral delivery. Bypassing the gastric tract increases cellular magnesium availability, calming micro-muscle spasms almost instantly."
  },
  {
    id: "art-2",
    title: "Creating a Bedroom Sanctuary: 3 Steps to Elevate Sleep Hygiene",
    expertName: "Dr. Kavita Rao",
    expertQualification: "Ph.D., Somnology Specialist",
    readingTime: "5 mins read",
    thumbnail: "https://images.unsplash.com/photo-1710839422734-de9f105bfce0?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    excerpt: "Unpack how temperature, transdermal GABA pathways, and specific natural linalool compounds signal sleep readiness to the pineal gland."
  },
  {
    id: "art-3",
    title: "Understanding Lactic Acid: How to Block Post-Workout Stiffness",
    expertName: "Coach Amit Roy",
    expertQualification: "Certified Olympic Strength Coach",
    readingTime: "3 mins read",
    thumbnail: "https://plus.unsplash.com/premium_photo-1682632321362-42e1f0a4dce9?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dp",
    excerpt: "Heavy legs after high-intensity intervals? Warm Epsom baths trigger mineral vasodilation, carrying inflammatory waste away from sore tissue fibers."
  }
];
