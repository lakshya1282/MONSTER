// Complete product details for all Monster Energy variants

export const productDetails = {
    green: {
        id: "green",
        name: "MONSTER ENERGY",
        tagline: "UNLEASH THE BEAST",
        subtitle: "The Original",
        color: "#00ff00",
        secondaryColor: "#003300",
        heroImage: "/A_monster_energy_2k_202602011655.jpeg",
        description: "Tear into a can of the meanest energy drink on the planet, Monster Energy. It's the ideal combo of the right ingredients in the right proportion to deliver the big bad buzz that only Monster can. Monster packs a powerful punch but has a smooth easy drinking flavor.",
        story: "Athletes, musicians, anarchists, co-ed's, road warriors, metal heads, geeks, hipsters, and bikers dig it – you will too.",
        
        flavorProfile: {
            primary: "Sweet Citrus",
            notes: ["Sweet", "Salty", "Citrus", "Smooth"],
            intensity: 9,
        },
        
        energyBlend: [
            { name: "Caffeine", amount: "160mg", description: "Maximum alertness and focus" },
            { name: "Taurine", amount: "2000mg", description: "Amino acid for endurance" },
            { name: "Panax Ginseng", amount: "400mg", description: "Ancient energy root" },
            { name: "B-Vitamins", amount: "240%", description: "Daily value per serving" },
            { name: "L-Carnitine", amount: "25mg", description: "Metabolic support" },
            { name: "Guarana", amount: "100mg", description: "Natural caffeine source" },
        ],
        
        nutrition: {
            servingSize: "16 fl oz (473mL)",
            servingsPerContainer: 1,
            calories: 210,
            totalFat: "0g",
            saturatedFat: "0g",
            transFat: "0g",
            cholesterol: "0mg",
            sodium: "370mg",
            totalCarbs: "54g",
            dietaryFiber: "0g",
            sugars: "54g",
            protein: "0g",
            vitaminB2: "220%",
            vitaminB3: "200%",
            vitaminB6: "200%",
            vitaminB12: "200%",
        },
        
        warnings: "CONSUME RESPONSIBLY: Not recommended for children, pregnant women, or people sensitive to caffeine. Limit 3 cans per day.",
        
        awards: ["#1 Energy Drink Worldwide", "100+ Countries", "Since 2002"],
    },

    ultra: {
        id: "ultra",
        name: "MONSTER ULTRA",
        tagline: "ZERO SUGAR. ZERO LIMITS.",
        subtitle: "The Zero Sugar",
        color: "#ffffff",
        secondaryColor: "#cccccc",
        heroImage: "/A_dark_blue_202602011712.jpeg",
        description: "A little less sweet, lighter-tasting, but with a full load of our Monster energy blend. White is the new black. Ultra has the citrus flavor you love, but with zero sugar and a lighter finish.",
        story: "Our team riders and Monster Girls wanted a new Monster drink. Something lighter with zero sugar but the same Monster energy. Ultra was born to satisfy the impossible.",
        
        flavorProfile: {
            primary: "Crisp Citrus",
            notes: ["Crisp", "Dry", "Refreshing", "Light"],
            intensity: 7,
        },
        
        energyBlend: [
            { name: "Caffeine", amount: "150mg", description: "Clean energy boost" },
            { name: "Taurine", amount: "2000mg", description: "Amino acid for endurance" },
            { name: "Panax Ginseng", amount: "400mg", description: "Ancient energy root" },
            { name: "B-Vitamins", amount: "240%", description: "Daily value per serving" },
            { name: "L-Carnitine", amount: "25mg", description: "Metabolic support" },
            { name: "Erythritol", amount: "Natural", description: "Zero calorie sweetener" },
        ],
        
        nutrition: {
            servingSize: "16 fl oz (473mL)",
            servingsPerContainer: 1,
            calories: 10,
            totalFat: "0g",
            saturatedFat: "0g",
            transFat: "0g",
            cholesterol: "0mg",
            sodium: "370mg",
            totalCarbs: "6g",
            dietaryFiber: "0g",
            sugars: "0g",
            protein: "0g",
            vitaminB2: "220%",
            vitaminB3: "200%",
            vitaminB6: "200%",
            vitaminB12: "200%",
        },
        
        warnings: "CONSUME RESPONSIBLY: Not recommended for children, pregnant women, or people sensitive to caffeine. Limit 3 cans per day.",
        
        awards: ["Zero Sugar #1", "60+ Countries", "Fastest Growing"],
    },

    red: {
        id: "red",
        name: "MONSTER ULTRA RED",
        tagline: "FEEL THE FIRE",
        subtitle: "Ultra Red",
        color: "#ff3333",
        secondaryColor: "#990000",
        heroImage: "/A_red_monster_2k_202602011708.jpeg",
        description: "Ultra Red captures the explosive taste of mixed berries and tropical fruits with a crisp, refreshing finish. Zero sugar, full flavor, maximum energy.",
        story: "Born from the desire to fuel athletes and thrill-seekers with a burst of berry energy. Ultra Red is the perfect balance of sweet and tart.",
        
        flavorProfile: {
            primary: "Mixed Berry",
            notes: ["Berry", "Tropical", "Tangy", "Smooth"],
            intensity: 8,
        },
        
        energyBlend: [
            { name: "Caffeine", amount: "150mg", description: "Clean energy boost" },
            { name: "Taurine", amount: "2000mg", description: "Amino acid for endurance" },
            { name: "Panax Ginseng", amount: "400mg", description: "Ancient energy root" },
            { name: "B-Vitamins", amount: "240%", description: "Daily value per serving" },
            { name: "L-Carnitine", amount: "25mg", description: "Metabolic support" },
            { name: "Guarana", amount: "100mg", description: "Natural caffeine source" },
        ],
        
        nutrition: {
            servingSize: "16 fl oz (473mL)",
            servingsPerContainer: 1,
            calories: 10,
            totalFat: "0g",
            saturatedFat: "0g",
            transFat: "0g",
            cholesterol: "0mg",
            sodium: "360mg",
            totalCarbs: "5g",
            dietaryFiber: "0g",
            sugars: "0g",
            protein: "0g",
            vitaminB2: "220%",
            vitaminB3: "200%",
            vitaminB6: "200%",
            vitaminB12: "200%",
        },
        
        warnings: "CONSUME RESPONSIBLY: Not recommended for children, pregnant women, or people sensitive to caffeine. Limit 3 cans per day.",
        
        awards: ["Berry Blast", "Zero Calories", "Full Power"],
    },

    pink: {
        id: "pink",
        name: "PIPELINE PUNCH",
        tagline: "JUICE MONSTER",
        subtitle: "Tropical Punch",
        color: "#ff69b4",
        secondaryColor: "#cc1177",
        heroImage: "/A_pink_monster_202602011710.jpeg",
        description: "Pipeline Punch is a tribute to Hawaii's famous surf break. Bursting with passionfruit, orange, and guava flavors, this Juice Monster delivers tropical energy like a perfect wave.",
        story: "Named after the legendary Banzai Pipeline on Oahu's North Shore, Pipeline Punch brings the spirit of aloha and the power of the ocean to every sip.",
        
        flavorProfile: {
            primary: "Tropical Punch",
            notes: ["Passionfruit", "Orange", "Guava", "Tropical"],
            intensity: 8,
        },
        
        energyBlend: [
            { name: "Caffeine", amount: "160mg", description: "Maximum alertness and focus" },
            { name: "Taurine", amount: "2000mg", description: "Amino acid for endurance" },
            { name: "Panax Ginseng", amount: "400mg", description: "Ancient energy root" },
            { name: "B-Vitamins", amount: "240%", description: "Daily value per serving" },
            { name: "L-Carnitine", amount: "25mg", description: "Metabolic support" },
            { name: "Real Juice", amount: "10%", description: "Natural fruit content" },
        ],
        
        nutrition: {
            servingSize: "16 fl oz (473mL)",
            servingsPerContainer: 1,
            calories: 230,
            totalFat: "0g",
            saturatedFat: "0g",
            transFat: "0g",
            cholesterol: "0mg",
            sodium: "340mg",
            totalCarbs: "58g",
            dietaryFiber: "0g",
            sugars: "55g",
            protein: "0g",
            vitaminB2: "220%",
            vitaminB3: "200%",
            vitaminB6: "200%",
            vitaminB12: "200%",
        },
        
        warnings: "CONSUME RESPONSIBLY: Not recommended for children, pregnant women, or people sensitive to caffeine. Limit 3 cans per day.",
        
        awards: ["10% Real Juice", "Tropical Flavor", "Surfer's Choice"],
    },
};

// Helper to get product by type
export const getProduct = (type) => productDetails[type] || productDetails.green;
