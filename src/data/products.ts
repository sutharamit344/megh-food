export interface Product {
  id: string;
  name: string;
  hindiName?: string;
  category: string;
  packSize: string;
  description: string;
  image: string;
  featured?: boolean;
  tags: string[];
  specs?: { [key: string]: string };
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  itemCount: number;
  gradient: string;
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  image: string;
  author: string;
}

export const CATEGORIES: Category[] = [
  {
    id: "flours",
    name: "Premium Flours",
    description: "Super fine traditional flours milled to perfection for authentic Indian culinary experiences.",
    icon: "Wheat",
    itemCount: 8,
    gradient: "from-blue-600/20 to-blue-400/20",
    image: "/images/cat_flours.png"
  },
  {
    id: "dalia-millets",
    name: "Dalia & Millets",
    description: "Nutrient-rich ancient grains and broken wheat for wholesome, healthy daily diets.",
    icon: "Sprout",
    itemCount: 9,
    gradient: "from-emerald-500/20 to-teal-500/20",
    image: "/images/cat_millets.png"
  },
  {
    id: "mamra-makkai",
    name: "Mamra & Makkai",
    description: "Crisp puffed rice and premium corn snacks sourced directly from prime agricultural regions.",
    icon: "Sun",
    itemCount: 5,
    gradient: "from-blue-500/20 to-indigo-500/20",
    image: "/images/cat_mamra.png"
  },
  {
    id: "fryums-snacks",
    name: "Fryums & Papad",
    description: "Vibrant traditional fryums, pani puri foochka pellets, and artisanal khichiya papads.",
    icon: "Sparkles",
    itemCount: 9,
    gradient: "from-purple-500/20 to-pink-500/20",
    image: "/images/cat_fryums.png"
  }
];

export const PRODUCTS: Product[] = [
  // Flours
  {
    id: "besan-superfine",
    name: "Super Fine Besan",
    hindiName: "बेसन",
    category: "flours",
    packSize: "2 LBS (908 GM)",
    description: "Premium quality super fine chana dal flour, impeccably milled for traditional sweets, pakoras, and savory delicacies.",
    image: "/images/prod_besan.png",
    featured: true,
    tags: ["Super Fine", "Gluten Free", "High Protein", "100% Pure"],
    specs: { "Sourcing": "Central India", "Milling": "Ultra-Fine Micronized", "Shelf Life": "12 Months" }
  },
  {
    id: "ragi-flour",
    name: "Finger Millet Flour (Ragi)",
    hindiName: "रागी आटा",
    category: "flours",
    packSize: "2 LBS (908 GM)",
    description: "Calcium-rich traditional ragi flour, perfect for healthy dosas, rotis, and infant porridge recipes.",
    image: "/images/prod_ragi.png",
    featured: true,
    tags: ["Rich in Calcium", "Ancient Grain", "Diabetic Friendly"],
    specs: { "Sourcing": "Karnataka, India", "Processing": "Cleaned & Stone Ground", "Shelf Life": "12 Months" }
  },
  {
    id: "vrat-fasting-mix",
    name: "Vrat Special Fasting Mix Flour",
    hindiName: "व्रत स्पेशल आटा",
    category: "flours",
    packSize: "2 LBS (908 GM)",
    description: "Specialized proprietary blend of rajgira, singhara, and sama flours curated specifically for traditional Indian fasting days.",
    image: "/images/prod_vrat.png",
    featured: true,
    tags: ["Fasting Special", "Upwas Essential", "Premium Blend"],
    specs: { "Ingredients": "Rajgira, Singhara, Sama", "Purity": "100% Vrat Compliant", "Shelf Life": "12 Months" }
  },

  // Dalia & Millets
  {
    id: "dalia-coarse",
    name: "Dalia (Coarse)",
    hindiName: "दलिया (मोटा)",
    category: "dalia-millets",
    packSize: "2 LBS",
    description: "Premium coarse broken wheat, rich in dietary fiber and essential nutrients for traditional hearty porridges.",
    image: "/images/prod_dalia.png",
    featured: false,
    tags: ["High Fiber", "Breakfast Essential", "Coarse Grind"],
    specs: { "Grain Type": "Durum Wheat", "Texture": "Coarse", "Shelf Life": "12 Months" }
  },
  {
    id: "dalia-medium",
    name: "Dalia (Medium)",
    hindiName: "दलिया (मध्यम)",
    category: "dalia-millets",
    packSize: "2 LBS",
    description: "Perfectly graded medium broken wheat, balancing texture and cooking speed for daily khichdi and lapsi.",
    image: "/images/prod_dalia.png",
    featured: true,
    tags: ["Medium Grind", "Quick Cooking", "Versatile"],
    specs: { "Grain Type": "Durum Wheat", "Texture": "Medium", "Shelf Life": "12 Months" }
  },
  {
    id: "dalia-fine",
    name: "Dalia (Fine)",
    hindiName: "दलिया (बारीक)",
    category: "dalia-millets",
    packSize: "2 LBS",
    description: "Delicate fine broken wheat designed for smooth sweet puddings, sheera, and quick-digesting light meals.",
    image: "/images/prod_dalia.png",
    featured: false,
    tags: ["Fine Grind", "Easy Digestion", "Dessert Special"],
    specs: { "Grain Type": "Durum Wheat", "Texture": "Fine", "Shelf Life": "12 Months" }
  },
  {
    id: "bajri-flour",
    name: "Bajri Flour (Pearl Millet)",
    hindiName: "बाजरा आटा",
    category: "dalia-millets",
    packSize: "2 LBS | 4 LBS",
    description: "Authentic stone-ground pearl millet flour, highly prized for winter rotlas and traditional rustic flatbreads.",
    image: "/images/cat_millets.png",
    featured: false,
    tags: ["Winter Essential", "Gluten Free", "Traditional"],
    specs: { "Sourcing": "Rajasthan, India", "Grind": "Traditional Stone", "Shelf Life": "12 Months" }
  },
  {
    id: "jowar-flour",
    name: "Jowar Flour (Sorghum)",
    hindiName: "ज्वार आटा",
    category: "dalia-millets",
    packSize: "2 LBS | 4 LBS",
    description: "Gluten-free sorghum flour packed with micronutrients, offering a light and healthy alternative to wheat.",
    image: "/images/cat_millets.png",
    featured: false,
    tags: ["Gluten Free", "Sorghum", "Heart Healthy"],
    specs: { "Sourcing": "Maharashtra, India", "Allergen": "100% Gluten Free", "Shelf Life": "12 Months" }
  },
  {
    id: "kodri-flour",
    name: "Kodri Flour (Kodo Millet)",
    hindiName: "कोदरी आटा",
    category: "dalia-millets",
    packSize: "2 LBS",
    description: "Rare ancient kodo millet flour, boasting a low glycemic index and exceptional antioxidant properties.",
    image: "/images/cat_millets.png",
    featured: false,
    tags: ["Low GI", "Ancient Grain", "Rare Millet"],
    specs: { "Grain Type": "Kodo Millet", "Health Benefit": "Blood Sugar Management", "Shelf Life": "12 Months" }
  },
  {
    id: "kuttu-flour",
    name: "Kuttu Flour (Buckwheat)",
    hindiName: "कुट्टू आटा",
    category: "dalia-millets",
    packSize: "400 GM",
    description: "Premium dark buckwheat flour, an indispensable staple for fasting delicacies like kuttu pakoras and puris.",
    image: "/images/cat_millets.png",
    featured: false,
    tags: ["Fasting Staple", "Buckwheat", "Rich in Iron"],
    specs: { "Category": "Fasting / Upwas", "Sourcing": "Himalayan Foothills", "Shelf Life": "12 Months" }
  },
  {
    id: "sattu-flour",
    name: "Sattu Flour (Roasted Gram)",
    hindiName: "सत्तू आटा",
    category: "dalia-millets",
    packSize: "2 LBS",
    description: "Traditional roasted Bengal gram flour, celebrated as a natural protein powerhouse for instant energy drinks and parathas.",
    image: "/images/cat_millets.png",
    featured: true,
    tags: ["Instant Energy", "High Protein", "Cooling Effect"],
    specs: { "Preparation": "Dry Roasted & Ground", "Protein Content": "20g per 100g", "Shelf Life": "12 Months" }
  },

  // Mamra & Makkai
  {
    id: "basmati-murmura-large",
    name: "Basmati Murmura (Premium)",
    hindiName: "बासमती मुरमुरा",
    category: "mamra-makkai",
    packSize: "1.1 LBS (500 GM)",
    description: "Extra long grain Basmati puffed rice, offering an unmatched crisp crunch and delicate aroma for elite bhel puris.",
    image: "/images/prod_mamra.png",
    featured: true,
    tags: ["Extra Long Grain", "Aromatic", "Super Crisp"],
    specs: { "Rice Origin": "Taraori Basmati", "Roasting": "Sand-Roast Traditional", "Shelf Life": "9 Months" }
  },
  {
    id: "makkai-ball",
    name: "Makkai Ball (Corn Ball)",
    hindiName: "मक्कई बॉल",
    category: "mamra-makkai",
    packSize: "10.5 OZ (300 GM)",
    description: "Golden puffed corn balls, naturally sweet and delightfully crunchy, perfect for gourmet snack mixes and chivdas.",
    image: "/images/cat_mamra.png",
    featured: true,
    tags: ["Corn Snack", "Gourmet Crunch", "Kids Favorite"],
    specs: { "Base": "Non-GMO Corn", "Oil Absorption": "Ultra-Low", "Shelf Life": "9 Months" }
  },
  {
    id: "kolhapuri-murmura",
    name: "Kolhapuri Murmura",
    hindiName: "कोल्हापुरी मुरमुरा",
    category: "mamra-makkai",
    packSize: "500 GM",
    description: "Specially puffed dense murmura originating from Kolhapur, designed to hold crunch in spicy liquid misals and bhels.",
    image: "/images/prod_mamra.png",
    featured: false,
    tags: ["Kolhapur Special", "Dense Crunch", "Street Food Grade"],
    specs: { "Origin": "Maharashtra", "Specialty": "Soggy-Resistant", "Shelf Life": "9 Months" }
  },
  {
    id: "bhadang-murmura",
    name: "Bhadang Murmura",
    hindiName: "भड़ंग मुरमुरा",
    category: "mamra-makkai",
    packSize: "500 GM",
    description: "Thick, bold puffed rice specifically sorted for crafting authentic spicy Maharashtrian Bhadang garlic chivda.",
    image: "/images/prod_mamra.png",
    featured: false,
    tags: ["Bold Grain", "Chivda Special", "Authentic"],
    specs: { "Sorting": "Optical Color Sorted", "Application": "Spicy Chivda", "Shelf Life": "9 Months" }
  },
  {
    id: "wheat-mamra",
    name: "Wheat Mamra",
    hindiName: "गेहूँ ममरा",
    category: "mamra-makkai",
    packSize: "200 GM",
    description: "Lightly roasted puffed whole wheat grains, providing a fiber-rich, low-calorie alternative for health-conscious snacking.",
    image: "/images/cat_mamra.png",
    featured: false,
    tags: ["Puffed Wheat", "Low Calorie", "Diet Snack"],
    specs: { "Grain": "Whole Wheat", "Processing": "High Pressure Puffing", "Shelf Life": "9 Months" }
  },

  // Fryums & Papad
  {
    id: "wheel-color-fryums",
    name: "Wheel Color Fryums",
    hindiName: "रंगीन व्हील फ्रायम्स",
    category: "fryums-snacks",
    packSize: "200 GM",
    description: "Classic multicolored wheel-shaped snack pellets that expand beautifully upon frying, loved by children and adults alike.",
    image: "/images/prod_papad.png",
    featured: false,
    tags: ["Multi Color", "High Expansion", "Instant Fry"],
    specs: { "Base": "Wheat & Corn Starch", "Colors": "Food Grade Permitted", "Shelf Life": "12 Months" }
  },
  {
    id: "color-fryums",
    name: "Color Fryums (Star & Mix)",
    hindiName: "मिक्स कलर फ्रायम्स",
    category: "fryums-snacks",
    packSize: "200 GM",
    description: "Assorted vibrant shapes offering a delightful crispy texture and festive visual appeal for grand family dinners.",
    image: "/images/cat_fryums.png",
    featured: false,
    tags: ["Assorted Shapes", "Crisp Texture", "Festive"],
    specs: { "Expansion Ratio": "3X", "Frying Temp": "180°C - 190°C", "Shelf Life": "12 Months" }
  },
  {
    id: "color-fryums-rings",
    name: "Color Fryums Rings",
    hindiName: "रिंग फ्रायम्स",
    category: "fryums-snacks",
    packSize: "200 GM",
    description: "Crunchy ring-shaped pellets with excellent oil drainage properties, ensuring a light and airy bite every time.",
    image: "/images/cat_fryums.png",
    featured: false,
    tags: ["Ring Shape", "Low Oil Absorption", "Light Crunch"],
    specs: { "Shape": "Hollow Ring", "Texture": "Airy & Crisp", "Shelf Life": "12 Months" }
  },
  {
    id: "pipe-fryums",
    name: "Pipe Fryums (Yellow)",
    hindiName: "पाइप फ्रायम्स",
    category: "fryums-snacks",
    packSize: "200 GM",
    description: "Long traditional yellow pipe fryums, famous for their hollow crunch and ability to hold tangy spice dustings.",
    image: "/images/cat_fryums.png",
    featured: false,
    tags: ["Traditional Pipe", "Yellow Corn Base", "Extra Long"],
    specs: { "Length": "75mm - 80mm", "Base": "Corn & Potato", "Shelf Life": "12 Months" }
  },
  {
    id: "foochka-pani-puri",
    name: "Foochka (Pani Puri Pellets)",
    hindiName: "फुचका (पानी पूरी)",
    category: "fryums-snacks",
    packSize: "250 GM | 2 LBS",
    description: "Perfectly round, premium Pani Puri / Golgappa pellets that puff into flawless, crisp spheres ready for spicy mint water.",
    image: "/images/prod_papad.png",
    featured: true,
    tags: ["100% Puffing Guarantee", "Street Food Grade", "Super Crisp"],
    specs: { "Puffing Rate": "99.8%", "Wall Thickness": "Uniform", "Shelf Life": "12 Months" }
  },
  {
    id: "foochka-no-maida",
    name: "Foochka (Without Maida)",
    hindiName: "फुचका (बिना मैदा)",
    category: "fryums-snacks",
    packSize: "250 GM",
    description: "Healthier whole wheat and semolina pani puri pellets crafted entirely without maida (refined flour) for guilt-free indulgence.",
    image: "/images/prod_papad.png",
    featured: true,
    tags: ["Zero Maida", "Whole Wheat Base", "Healthier Choice"],
    specs: { "Ingredients": "Semolina, Whole Wheat", "Maida Content": "0%", "Shelf Life": "12 Months" }
  },
  {
    id: "urad-disco-papad",
    name: "Urad Disco Papad",
    hindiName: "उड़द डिस्को पापड़",
    category: "fryums-snacks",
    packSize: "200 GM",
    description: "Miniature bite-sized urad dal papads seasoned with black pepper and asafoetida, ideal for quick roasting or frying.",
    image: "/images/prod_papad.png",
    featured: false,
    tags: ["Bite Sized", "Spicy Pepper", "Handmade Taste"],
    specs: { "Dal Type": "Split Black Urad", "Seasoning": "Tellicherry Pepper", "Shelf Life": "12 Months" }
  },
  {
    id: "jeera-khichiya",
    name: "Jeera Khichiya Papad",
    hindiName: "जीरा खिचीया पापड़",
    category: "fryums-snacks",
    packSize: "200 GM",
    description: "Authentic Rajasthani rice khichiya papad generously studded with aromatic cumin seeds, delivering a spectacular melt-in-mouth crunch.",
    image: "/images/prod_papad.png",
    featured: true,
    tags: ["Rajasthani Special", "Rich Cumin", "Melt in Mouth"],
    specs: { "Base": "Rice Flour", "Spice": "Premium Cumin (Jeera)", "Shelf Life": "12 Months" }
  },
  {
    id: "green-chilli-khichiya",
    name: "Green Chilli Khichiya Papad",
    hindiName: "हरी मिर्च खिचीया",
    category: "fryums-snacks",
    packSize: "200 GM",
    description: "Fiery rice khichiya infused with fresh green chilli paste and spices, creating a sensational spicy accompaniment to meals.",
    image: "/images/prod_papad.png",
    featured: false,
    tags: ["Spicy Green Chilli", "Artisanal", "Bold Flavor"],
    specs: { "Infusion": "Fresh Green Chilli Puree", "Origin": "Gujarat/Rajasthan", "Shelf Life": "12 Months" }
  }
];

export const COMPANY_STATS = [
  { label: "Founded in Canada", value: "Dec 2016", icon: "Calendar", change: "+8 Years of Trust" },
  { label: "Retail & B2B Partners", value: "450+", icon: "Building2", change: "Coast-to-Coast" },
  { label: "Annual Import Volume", value: "12k+ Tons", icon: "Ship", change: "Direct from India" },
  { label: "Product SKU Ecosystem", value: "120+", icon: "PackageCheck", change: "100% Quality Checked" }
];

export const TIMELINE = [
  {
    year: "December 2016",
    title: "Inception & Foundation",
    description: "Founded in Canada with a core mission to connect the growing diaspora with uncompromised, authentic Indian flours and grocery essentials."
  },
  {
    year: "2018 - 2019",
    title: "Distribution Network Expansion",
    description: "Scaled warehousing capabilities and established robust logistics pipelines across Ontario, British Columbia, and Alberta."
  },
  {
    year: "2021 - 2022",
    title: "Product Ecosystem Diversification",
    description: "Introduced specialized ancient grains, premium millets, and artisanal snacking ranges, catering to holistic health and culinary needs."
  },
  {
    year: "2024 - Present",
    title: "Cloud & Tech-Enabled Supply Chain",
    description: "Pioneering AI-driven inventory forecasting and automated B2B import/export tracking to guarantee 99.9% fulfillment consistency nationwide."
  }
];

export const TESTIMONIALS = [
  {
    quote: "Megh Foods has completely transformed our supply chain. Their Super Fine Besan and Foochka pellets have unparalleled consistency. Our sales have grown 40% since stocking their brand.",
    author: "Rajesh Patel",
    role: "Owner, Maple Indian Supermarket",
    location: "Toronto, ON",
    rating: 5
  },
  {
    quote: "As a distributor catering to large supermarket chains and wholesale distributors, reliability is everything. Megh Foods delivers impeccable quality on time, every single time. Truly a tech-enabled enterprise.",
    author: "Gurmeet Singh",
    role: "Procurement Head, Pacific Ethnic Distribution",
    location: "Vancouver, BC",
    rating: 5
  },
  {
    quote: "The quality of their Vrat Special Flours and Khichiya papads is exactly like what we had back in Gujarat. Our Canadian customers absolutely love the authentic taste and premium packaging.",
    author: "Pooja Sharma",
    role: "Category Manager, FreshMart Canada",
    location: "Calgary, AB",
    rating: 5
  }
];

export const BLOG_POSTS = [
  {
    id: "ai-in-global-food-import",
    title: "Next-Gen Supply Chain: How AI is Revolutionizing Trans-Pacific Food Imports",
    excerpt: "Explore how Megh Foods Canada leverages advanced machine learning algorithms to predict demand, optimize container shipping routes, and maintain absolute freshness.",
    date: "May 12, 2026",
    category: "Tech & Supply Chain",
    readTime: "4 min read",
    image: "/images/blog-ai.png",
    author: "Supply Chain AI Team"
  },
  {
    id: "mastering-authentic-flours",
    title: "The Science of Milling: Why Ultra-Fine Besan and Ragi Transform Indian Culinary Arts",
    excerpt: "An in-depth guide into the stone-grinding and micronization technology that preserves the cellular nutrient density and aroma of traditional Indian flours.",
    date: "April 28, 2026",
    category: "Quality & Nutrition",
    readTime: "6 min read",
    image: "/images/blog-flour.png",
    author: "Quality Assurance Lead"
  },
  {
    id: "connecting-canada-with-culture",
    title: "Rooted in India, Loved in Canada: The Art of Traditional Snacking and Artisanal Papads",
    excerpt: "Discover the remarkable culinary heritage of authentic khichiya papads and crispy fryums, crafted with traditional recipes for the ultimate crunch.",
    date: "March 15, 2026",
    category: "Culinary Heritage",
    readTime: "5 min read",
    image: "/images/products_banner.png",
    author: "Culinary Procurement Director"
  }
];

export const WHY_CHOOSE_US = [
  {
    title: "AI-Powered Quality Sourcing",
    description: "We utilize predictive analytics to partner exclusively with top-tier agricultural producers in India, ensuring batch-to-batch consistency.",
    icon: "Cpu"
  },
  {
    title: "End-to-End Cold Chain Integrity",
    description: "From trans-oceanic containers to Canadian distribution hubs, our temperature-monitored logistics preserve absolute aroma and freshness.",
    icon: "ShieldCheck"
  },
  {
    title: "Coast-to-Coast Distribution",
    description: "Strategic fulfillment centers in Eastern and Western Canada guarantee rapid B2B replenishment and trusted shelf availability.",
    icon: "Truck"
  },
  {
    title: "Pure Authentic Sourcing",
    description: "Sourced directly from prime agricultural regions in India, guaranteeing uncompromised purity, flavor, and traditional taste.",
    icon: "Sparkles"
  }
];
