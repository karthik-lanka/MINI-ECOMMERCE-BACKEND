/**
 * Seed Demo Products Script
 *
 * Populates the database with demo fashion products across all categories.
 * Run: node seedProducts.js
 *
 * Categories: men, women, kids
 * Total products: 36 (12 per category)
 */

const mongoose = require("mongoose");
const Product = require("./models/Product");
const dotenv = require("dotenv");

dotenv.config();

const demoProducts = [
  // ─── MEN'S COLLECTION (12 products) ──────────────────────────
  {
    name: "Classic Tailored Blazer",
    description:
      "A timeless tailored blazer crafted from premium Italian wool blend fabric. Features a slim-fit silhouette with notch lapels, double-button closure, and fully lined interior. Perfect for office or evening events.",
    price: 8999,
    category: "men",
    brand: "Raymond",
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
    ],
    stock: 25,
  },
  {
    name: "Slim Fit Oxford Shirt",
    description:
      "Crisp button-down Oxford shirt in premium cotton. Features a modern slim fit, chest pocket, and rounded hem. A wardrobe essential that transitions effortlessly from work to weekend.",
    price: 2499,
    category: "men",
    brand: "Allen Solly",
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80",
    ],
    stock: 50,
  },
  {
    name: "Distressed Denim Jeans",
    description:
      "Authentic distressed denim jeans with a relaxed tapered fit. Made from heavyweight 12oz selvedge denim with natural fading and whisker details. Five-pocket styling with antique brass hardware.",
    price: 3499,
    category: "men",
    brand: "Levi's",
    sizes: ["28", "30", "32", "34", "36"],
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80",
    ],
    stock: 40,
  },
  {
    name: "Premium Leather Jacket",
    description:
      "Handcrafted genuine lambskin leather jacket with a classic biker silhouette. Features asymmetric zip closure, snap-button lapels, zippered pockets, and quilted lining for warmth.",
    price: 14999,
    category: "men",
    brand: "Roadster",
    sizes: ["M", "L", "XL", "XXL"],
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80",
    ],
    stock: 15,
  },
  {
    name: "Crew Neck Cashmere Sweater",
    description:
      "Luxuriously soft crew neck sweater knitted from 100% Mongolian cashmere. Features ribbed cuffs, hem, and neckline with a relaxed yet refined fit. Lightweight enough for layering.",
    price: 5999,
    category: "men",
    brand: "Peter England",
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1614975059251-992f11792571?w=600&q=80",
    ],
    stock: 30,
  },
  {
    name: "Cotton Chino Trousers",
    description:
      "Versatile chino trousers in stretch cotton twill. Features a flat front, slash pockets, and tapered leg for a modern silhouette. Garment-dyed for a rich, lived-in colour.",
    price: 2999,
    category: "men",
    brand: "Van Heusen",
    sizes: ["28", "30", "32", "34", "36"],
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80",
    ],
    stock: 45,
  },
  {
    name: "Graphic Print T-Shirt",
    description:
      "Statement-making graphic tee printed on ultra-soft combed cotton. Features an original urban art-inspired design with a regular fit and reinforced shoulder seams for durability.",
    price: 1299,
    category: "men",
    brand: "H&M",
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80",
    ],
    stock: 60,
  },
  {
    name: "Formal Three-Piece Suit",
    description:
      "Elegant three-piece suit in midnight navy with subtle pinstripe pattern. Includes single-breasted jacket, matching waistcoat, and flat-front trousers. Half-canvas construction for superior drape.",
    price: 18999,
    category: "men",
    brand: "Raymond",
    sizes: ["38", "40", "42", "44"],
    images: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
    ],
    stock: 10,
  },
  {
    name: "Hooded Puffer Jacket",
    description:
      "Insulated puffer jacket with sustainable recycled polyester fill. Features detachable hood, water-resistant outer shell, zip pockets, and elastic cuffs. Lightweight yet exceptionally warm.",
    price: 4999,
    category: "men",
    brand: "Wildcraft",
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1544923246-77307dd270b1?w=600&q=80",
    ],
    stock: 20,
  },
  {
    name: "Linen Casual Shirt",
    description:
      "Relaxed fit shirt in pure European linen with a spread collar and roll-up sleeve tabs. Breathable and lightweight, ideal for warm weather and resort wear. Enzyme-washed for softness.",
    price: 2199,
    category: "men",
    brand: "FabIndia",
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80",
    ],
    stock: 35,
  },
  {
    name: "Jogger Track Pants",
    description:
      "Modern athletic joggers in French terry cotton blend. Features tapered leg, elastic waistband with drawstring, side pockets, and ribbed cuffs. Perfect for active days or casual lounging.",
    price: 1799,
    category: "men",
    brand: "Nike",
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600&q=80",
    ],
    stock: 55,
  },
  {
    name: "Polo Collar T-Shirt",
    description:
      "Classic polo in piqué cotton with contrast tipping on collar and cuffs. Features a regular fit, two-button placket, and embroidered logo. A versatile piece for smart-casual dressing.",
    price: 1599,
    category: "men",
    brand: "U.S. Polo",
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1625910513413-5fc5b62108af?w=600&q=80",
    ],
    stock: 65,
  },

  // ─── WOMEN'S COLLECTION (12 products) ────────────────────────
  {
    name: "Floral Maxi Dress",
    description:
      "Elegant floor-length maxi dress featuring a vibrant floral print on flowing chiffon. Empire waistline with delicate ruffle trim, V-neckline, and flutter sleeves. Perfect for garden parties and summer weddings.",
    price: 4999,
    category: "women",
    brand: "ZARA",
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80",
    ],
    stock: 25,
  },
  {
    name: "High-Waisted Palazzo Pants",
    description:
      "Flowing palazzo pants in luxurious crepe fabric with a flattering high waist and wide leg. Features hidden side zip, pressed front creases, and elegant drape. Pairs beautifully with fitted tops.",
    price: 2799,
    category: "women",
    brand: "W",
    sizes: ["XS", "S", "M", "L"],
    images: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80",
    ],
    stock: 30,
  },
  {
    name: "Embroidered Anarkali Kurta",
    description:
      "Stunning Anarkali kurta with intricate hand embroidery on georgette fabric. Features a flared silhouette, scalloped neckline, three-quarter sleeves, and comes with a matching dupatta and churidar.",
    price: 6499,
    category: "women",
    brand: "Biba",
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80",
    ],
    stock: 20,
  },
  {
    name: "Cropped Denim Jacket",
    description:
      "Trendy cropped denim jacket in medium-wash blue with raw hem detailing. Classic collar, button-front closure, flap chest pockets, and side seam pockets. A versatile layering essential.",
    price: 3299,
    category: "women",
    brand: "Levi's",
    sizes: ["XS", "S", "M", "L"],
    images: [
      "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&q=80",
    ],
    stock: 35,
  },
  {
    name: "Silk Wrap Blouse",
    description:
      "Sophisticated wrap blouse in pure mulberry silk with a subtle sheen. Features self-tie waist, V-neckline, and long sleeves with button cuffs. Drapes beautifully for an effortlessly polished look.",
    price: 3999,
    category: "women",
    brand: "Mango",
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600&q=80",
    ],
    stock: 28,
  },
  {
    name: "Pleated Midi Skirt",
    description:
      "Accordion-pleated midi skirt in shimmering metallic fabric. Features an elasticated waistband and falls below the knee for an elegant silhouette. A statement piece for special occasions.",
    price: 2999,
    category: "women",
    brand: "Forever 21",
    sizes: ["XS", "S", "M", "L"],
    images: [
      "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&q=80",
    ],
    stock: 22,
  },
  {
    name: "Oversized Knit Cardigan",
    description:
      "Cozy oversized cardigan in chunky cable-knit cotton blend. Features an open front, dropped shoulders, ribbed cuffs and hem, and side patch pockets. Perfect for layering during autumn.",
    price: 3499,
    category: "women",
    brand: "H&M",
    sizes: ["S/M", "L/XL"],
    images: [
      "https://images.unsplash.com/photo-1434389677669-e08b4cda3a20?w=600&q=80",
    ],
    stock: 30,
  },
  {
    name: "Fitted Bodycon Dress",
    description:
      "Figure-hugging bodycon dress in premium double-knit jersey. Features a square neckline, short sleeves, and knee-length hem. Smooth, structured fabric provides a flattering, sculpted silhouette.",
    price: 2499,
    category: "women",
    brand: "ZARA",
    sizes: ["XS", "S", "M", "L"],
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80",
    ],
    stock: 40,
  },
  {
    name: "Printed Saree with Blouse",
    description:
      "Exquisite digital print saree on soft georgette with a coordinated unstitched blouse piece. Features modern abstract motifs, delicate border work, and lightweight drape for all-day comfort.",
    price: 7999,
    category: "women",
    brand: "Sabyasachi",
    sizes: ["Free Size"],
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80",
    ],
    stock: 15,
  },
  {
    name: "Athletic Leggings",
    description:
      "High-performance leggings in moisture-wicking four-way stretch fabric. Features a high waistband with hidden pocket, flatlock seams, and squat-proof coverage. Ideal for yoga, running, or gym sessions.",
    price: 1999,
    category: "women",
    brand: "Nike",
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80",
    ],
    stock: 50,
  },
  {
    name: "Trench Coat",
    description:
      "Classic double-breasted trench coat in water-resistant gabardine. Features storm flap, gun flap, self-belt at waist, and check lining. A timeless investment piece that elevates any outfit.",
    price: 9999,
    category: "women",
    brand: "Mango",
    sizes: ["S", "M", "L"],
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80",
    ],
    stock: 12,
  },
  {
    name: "Off-Shoulder Crop Top",
    description:
      "Playful off-shoulder crop top in lightweight cotton with smocked elastic bodice. Features puff sleeves and a relaxed fit. Perfect for pairing with high-waisted jeans or skirts.",
    price: 1499,
    category: "women",
    brand: "Forever 21",
    sizes: ["XS", "S", "M", "L"],
    images: [
      "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=600&q=80",
    ],
    stock: 45,
  },

  // ─── KIDS' COLLECTION (12 products) ──────────────────────────
  {
    name: "Dinosaur Print T-Shirt",
    description:
      "Fun and colorful dinosaur graphic tee made from 100% organic cotton. Pre-shrunk with reinforced neck and shoulder seams. Easy-care fabric that stays soft wash after wash.",
    price: 699,
    category: "kids",
    brand: "Carter's",
    sizes: ["2Y", "4Y", "6Y", "8Y", "10Y"],
    images: [
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80",
    ],
    stock: 60,
  },
  {
    name: "Rainbow Tutu Dress",
    description:
      "Magical rainbow layered tutu dress with a soft cotton bodice and multi-colored tulle skirt. Features sparkly waistband detail and comfortable jersey lining. A princess-worthy outfit for playtime or parties.",
    price: 1499,
    category: "kids",
    brand: "H&M Kids",
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    images: [
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=600&q=80",
    ],
    stock: 35,
  },
  {
    name: "Denim Dungarees",
    description:
      "Classic denim dungarees with adjustable shoulder straps and easy snap-button sides. Made from soft, stretchy denim for maximum comfort and freedom of movement. Features front kangaroo pocket.",
    price: 1799,
    category: "kids",
    brand: "GAP Kids",
    sizes: ["2Y", "3Y", "4Y", "5Y", "6Y"],
    images: [
      "https://images.unsplash.com/photo-1543854589-fdd4d3a0d181?w=600&q=80",
    ],
    stock: 40,
  },
  {
    name: "Superhero Hoodie",
    description:
      "Cozy fleece hoodie with an exciting superhero graphic and glow-in-the-dark print. Features front pocket, ribbed cuffs and hem, and brushed interior for extra warmth. Machine washable.",
    price: 1299,
    category: "kids",
    brand: "Max",
    sizes: ["4Y", "6Y", "8Y", "10Y", "12Y"],
    images: [
      "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=600&q=80",
    ],
    stock: 45,
  },
  {
    name: "Floral Summer Dress",
    description:
      "Sweet floral print summer dress in lightweight cotton voile. Features Peter Pan collar, puff sleeves, tiered ruffle skirt, and button-back closure. Lined bodice for comfortable all-day wear.",
    price: 1199,
    category: "kids",
    brand: "Mothercare",
    sizes: ["1-2Y", "2-3Y", "4-5Y", "6-7Y"],
    images: [
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80",
    ],
    stock: 30,
  },
  {
    name: "Cargo Jogger Pants",
    description:
      "Durable cargo joggers with multiple pockets for adventurous kids. Made from soft cotton-elastane blend with elastic waist and cuffs. Available in earth tones with contrast stitching details.",
    price: 999,
    category: "kids",
    brand: "Carter's",
    sizes: ["3Y", "4Y", "5Y", "6Y", "8Y"],
    images: [
      "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=600&q=80",
    ],
    stock: 50,
  },
  {
    name: "Striped Polo Shirt",
    description:
      "Smart striped polo shirt in breathable piqué cotton. Features contrast collar, two-button placket, and side vents. A miniature version of the classic grown-up style for little gentlemen.",
    price: 899,
    category: "kids",
    brand: "U.S. Polo Kids",
    sizes: ["4Y", "6Y", "8Y", "10Y"],
    images: [
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=600&q=80",
    ],
    stock: 55,
  },
  {
    name: "Winter Puffer Jacket",
    description:
      "Ultra-warm kids' puffer jacket with water-repellent nylon shell and synthetic down fill. Features detachable hood, reflective safety strips, and fleece-lined hand pockets. Keeps little ones cozy in chilly weather.",
    price: 2499,
    category: "kids",
    brand: "Decathlon",
    sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
    images: [
      "https://images.unsplash.com/photo-1503944168849-8bf86875bbd8?w=600&q=80",
    ],
    stock: 25,
  },
  {
    name: "Cotton Leggings Set",
    description:
      "Adorable two-pack cotton leggings set in fun prints and solid colors. Ultra-soft with covered elastic waistband for gentle comfort. Perfect for school, play, or layering under dresses.",
    price: 799,
    category: "kids",
    brand: "H&M Kids",
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    images: [
      "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=600&q=80",
    ],
    stock: 65,
  },
  {
    name: "School Uniform Set",
    description:
      "Complete school uniform set including button-down shirt and tailored shorts/skirt. Made from durable poly-cotton blend that resists wrinkles and stains. Comfortable fit designed for active school days.",
    price: 1599,
    category: "kids",
    brand: "Gini & Jony",
    sizes: ["4Y", "6Y", "8Y", "10Y", "12Y"],
    images: [
      "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=600&q=80",
    ],
    stock: 40,
  },
  {
    name: "Character Pyjama Set",
    description:
      "Adorable character-themed pyjama set with long-sleeve top and matching jogger bottoms. Made from super-soft brushed cotton for cozy bedtime comfort. Features all-over print of beloved cartoon characters.",
    price: 999,
    category: "kids",
    brand: "Max",
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    images: [
      "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=600&q=80",
    ],
    stock: 50,
  },
  {
    name: "Sporty Tracksuit",
    description:
      "Complete tracksuit set with zip-up jacket and matching jogger pants. Made from moisture-wicking performance fabric with mesh panels. Reflective branding and contrast piping for a sporty look.",
    price: 1899,
    category: "kids",
    brand: "Nike Kids",
    sizes: ["4Y", "6Y", "8Y", "10Y", "12Y"],
    images: [
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80",
    ],
    stock: 35,
  },
];

async function seedProducts() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI environment variable is not defined");
    }

    await mongoose.connect(process.env.MONGO_URI, { dbName: "fashion_ecommerce" });
    console.log("✅ Connected to MongoDB");

    // Check existing product count
    const existingCount = await Product.countDocuments();
    console.log(`📦 Existing products in database: ${existingCount}`);

    // Insert demo products
    const result = await Product.insertMany(demoProducts);
    console.log(`\n🎉 Successfully seeded ${result.length} demo products!\n`);

    // Summary by category
    const categories = {};
    for (const p of result) {
      categories[p.category] = (categories[p.category] || 0) + 1;
    }
    for (const [cat, count] of Object.entries(categories)) {
      console.log(`   👗 ${cat.charAt(0).toUpperCase() + cat.slice(1)}: ${count} products`);
    }

    const totalNow = await Product.countDocuments();
    console.log(`\n📊 Total products in database now: ${totalNow}\n`);

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("❌ Seed error:", error.message);
    process.exit(1);
  }
}

seedProducts();
