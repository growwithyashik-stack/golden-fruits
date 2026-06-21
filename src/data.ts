/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Category, Review } from './types';

export const categoriesData: Category[] = [
  {
    id: 'seasonal',
    name: 'Fresh Seasonal Fruits',
    image: 'https://images.unsplash.com/photo-1519996521430-02b798c1d881?auto=format&fit=crop&w=600&q=80',
    description: 'Picked at the absolute peak of ripeness and delivered daily.',
    count: 12
  },
  {
    id: 'imported',
    name: 'Imported Fruits',
    image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=600&q=80',
    description: 'Sourced from legendary orchards around the globe.',
    count: 8
  },
  {
    id: 'exotic',
    name: 'Exotic Fruits',
    image: 'https://images.unsplash.com/photo-1527325678964-54921661f888?auto=format&fit=crop&w=600&q=80',
    description: 'Rare and unique delicacies to elevate your standard palate.',
    count: 6
  },
  {
    id: 'organic',
    name: 'Organic Fruits',
    image: 'https://images.unsplash.com/photo-1543157148-f68f2ea227ed?auto=format&fit=crop&w=600&q=80',
    description: 'Certified 100% pesticide-free, sustainably cultivated.',
    count: 14
  },
  {
    id: 'citrus',
    name: 'Citrus Fruits',
    image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=600&q=80',
    description: 'Zesty, vitamin-packed natural immune boosters.',
    count: 9
  },
  {
    id: 'tropical',
    name: 'Tropical Fruits',
    image: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=600&q=80',
    description: 'Sun-drenched, luscious sweet treasures of the tropics.',
    count: 10
  },
  {
    id: 'boxes',
    name: 'Mixed Fruit Boxes',
    image: 'https://images.unsplash.com/photo-1614707267537-b85acf00c4b8?auto=format&fit=crop&w=600&q=80',
    description: 'Carefully portioned variety packs for family nutrition.',
    count: 4
  },
  {
    id: 'baskets',
    name: 'Premium Gift Baskets',
    image: 'https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=600&q=80',
    description: 'Artisanal gift box designs decorated for high-end gifting.',
    count: 7
  }
];

export const productsData: Product[] = [
  {
    id: '1',
    name: 'Alphonso Mango',
    price: 18.99,
    originalPrice: 22.50,
    rating: 4.9,
    reviewsCount: 148,
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=600&q=80',
    category: 'seasonal',
    description: 'Known worldwide as the King of Mangoes, prized for its butter-like texture, low fiber, and incredible fragrance.',
    detailedDescription: 'Handpicked from Devgad and Ratnagiri geographical regions, our Alphonso Mangoes are carefully packed in shock-proof custom nests. Sweet, deeply aromatic, and boasting a stunning golden hue, it is a seasonal treasure without parallel.',
    isFeatured: true,
    isNew: false,
    unit: 'Box of 6 Pcs',
    availability: 'In Stock',
    nutrition: {
      calories: 150,
      vitaminC: '100% DV',
      fiber: '3g',
      potassium: '325mg'
    }
  },
  {
    id: '2',
    name: 'Royal Dragon Fruit',
    price: 9.50,
    rating: 4.8,
    reviewsCount: 82,
    image: 'https://images.unsplash.com/photo-1527325678964-54921661f888?auto=format&fit=crop&w=600&q=80',
    category: 'exotic',
    description: 'Stunning bright magenta exterior with a high-nutrient deep pink or crisp white speckled flesh.',
    detailedDescription: 'Sourced from expert organic tropical growers, our Dragon Fruit is extraordinarily rich in prebiotics, loaded with tiny edible seeds that aid digestions, and offers a refreshing, mildly sweet flavor similar to pear and kiwi.',
    isFeatured: true,
    isNew: true,
    unit: '1 Pc (Approx 400g - 500g)',
    availability: 'In Stock',
    nutrition: {
      calories: 60,
      vitaminC: '35% DV',
      fiber: '4g',
      potassium: '290mg'
    }
  },
  {
    id: '3',
    name: 'Premium Hass Avocado',
    price: 11.99,
    originalPrice: 13.99,
    rating: 4.7,
    reviewsCount: 115,
    image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=600&q=80',
    category: 'organic',
    description: 'Buttery, rich in healthy monounsaturated fats, and harvested perfectly for a flawless texture.',
    detailedDescription: 'Direct from family orchards in Michoacán, these Hass avocados feature high oil content, meaning a superior creamy consistency. Excellent for gourmet spreads, premium guacamole, or sliced on freshly baked sourdough.',
    isFeatured: true,
    isNew: false,
    unit: '1 kg (Approx 4-5 Pcs)',
    availability: 'In Stock',
    nutrition: {
      calories: 320,
      vitaminC: '15% DV',
      fiber: '14g',
      potassium: '975mg'
    }
  },
  {
    id: '4',
    name: 'Zespri Gold Kiwi',
    price: 6.99,
    rating: 4.9,
    reviewsCount: 74,
    image: 'https://images.unsplash.com/photo-1585059895524-72359e061381?auto=format&fit=crop&w=600&q=80',
    category: 'imported',
    description: 'A sweet, tropical taste sensation with bronze, smooth, hairless skin and vibrant yellow interior.',
    detailedDescription: 'Boasting more than three times the Vitamin C content of oranges, our golden kiwis present a delightful, refreshing sweetness that lacks the tart bite of traditional green kiwis.',
    isFeatured: true,
    isNew: false,
    unit: 'Pack of 4 Pcs',
    availability: 'In Stock',
    nutrition: {
      calories: 110,
      vitaminC: '290% DV',
      fiber: '3.6g',
      potassium: '520mg'
    }
  },
  {
    id: '5',
    name: 'Organic Wild Blueberries',
    price: 8.50,
    originalPrice: 9.99,
    rating: 4.8,
    reviewsCount: 204,
    image: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=600&q=80',
    category: 'organic',
    description: 'Plump, deeply pigmented wild berries bursts with natural sweet juices and powerful antioxidants.',
    detailedDescription: 'Carefully hand-gathered and kept in temperature-controlled sustainable packaging. Wild blueberries pack an intense, concentrated flavor compared to standard farm-grown berries, and are an incredible brain-health superfood.',
    isFeatured: true,
    isNew: false,
    unit: 'Punnet (250g)',
    availability: 'In Stock',
    nutrition: {
      calories: 80,
      vitaminC: '24% DV',
      fiber: '4g',
      potassium: '110mg'
    }
  },
  {
    id: '6',
    name: 'Washington Red Apples',
    price: 7.25,
    rating: 4.6,
    reviewsCount: 93,
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80',
    category: 'imported',
    description: 'Crisp, bright crimson skinned apples with white, juicy, sweet pulp from the high valleys of Washington.',
    detailedDescription: 'Known worldwide for their classic heart shape and firm bite. These apples are clean washed and polished naturally without chemical waxes, ready to be enjoyed straight from the box.',
    isFeatured: true,
    isNew: false,
    unit: '1 kg (Approx 5-6 Pcs)',
    availability: 'In Stock',
    nutrition: {
      calories: 95,
      vitaminC: '14% DV',
      fiber: '4.4g',
      potassium: '195mg'
    }
  },
  {
    id: '7',
    name: 'Premium Green Grapes',
    price: 8.99,
    originalPrice: 10.50,
    rating: 4.8,
    reviewsCount: 102,
    image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8c?auto=format&fit=crop&w=600&q=80',
    category: 'seasonal',
    description: 'Seedless, crisp green globes offering a crisp bite and a perfect balance of tart-sweet fresh juice.',
    detailedDescription: 'Harvested in early morning mist from premium vineyards. Unmatched crispness and long-lasting freshness, making them excellent ready-to-eat office snack packs or cheese board additions.',
    isFeatured: true,
    isNew: false,
    unit: '500g Box',
    availability: 'In Stock',
    nutrition: {
      calories: 104,
      vitaminC: '22% DV',
      fiber: '1.4g',
      potassium: '288mg'
    }
  },
  {
    id: '8',
    name: 'Ruby Red Pomegranate',
    price: 10.99,
    rating: 4.7,
    reviewsCount: 61,
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80',
    category: 'seasonal',
    description: 'Deep red pearls overflowing with tart, crimson nectar inside a thick, beautiful protective shell.',
    detailedDescription: 'Sourced from ancient, sun-baked orchards, each pomegranate is heavily laden with sweet, juicy arils. Highly nutritious, packed with polyphenols, excellent for heart health and energetic vitality.',
    isFeatured: true,
    isNew: true,
    unit: 'Pack of 3 Large Pcs',
    availability: 'In Stock',
    nutrition: {
      calories: 120,
      vitaminC: '30% DV',
      fiber: '7g',
      potassium: '400mg'
    }
  },
  {
    id: '9',
    name: 'Imported Valencia Oranges',
    price: 8.20,
    rating: 4.5,
    reviewsCount: 88,
    image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=600&q=80',
    category: 'citrus',
    description: 'Incredibly sweet and outstandingly juicy, the ultimate oranges for premium freshly squeeshed juice.',
    detailedDescription: 'Picked fresh from maritime-climate groves. Valencia oranges are thin-skinned and famously packed with extra juice content, providing a perfect natural sweetness with minimal seeds.',
    isFeatured: false,
    isNew: false,
    unit: '1 kg (Approx 6 Pcs)',
    availability: 'In Stock',
    nutrition: {
      calories: 62,
      vitaminC: '116% DV',
      fiber: '3.1g',
      potassium: '237mg'
    }
  },
  {
    id: '10',
    name: 'Maui Queen Pineapple',
    price: 12.50,
    rating: 4.8,
    reviewsCount: 57,
    image: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=600&q=80',
    category: 'tropical',
    description: 'Incredible golden pineapple with an intensely sweet, low-acid flesh and aromatic tropical aroma.',
    detailedDescription: 'Sourced from the mineral-steeped volcanic volcanic slopes of Maui. This pineapple is packed with bromelain, a natural digestive enzyme, and harvested only when fully golden-ripe for maximized sweetness.',
    isFeatured: false,
    isNew: false,
    unit: '1 Large Pc (Approx 1.8kg)',
    availability: 'Limited Stock',
    nutrition: {
      calories: 82,
      vitaminC: '131% DV',
      fiber: '2.3g',
      potassium: '180mg'
    }
  },

  // Luxury Gift Box Products (for Fruit Gift Boxes Section)
  {
    id: 'box-1',
    name: 'Executive Corporate Gift Vault',
    price: 129.00,
    originalPrice: 149.00,
    rating: 4.9,
    reviewsCount: 34,
    image: 'https://images.unsplash.com/photo-1614707267537-b85acf00c4b8?auto=format&fit=crop&w=600&q=80',
    category: 'baskets',
    description: 'Elegant custom timber chest curated with golden mangoes, structural dragonfruit, and imported specialty berries.',
    detailedDescription: 'The ultimate professional statement of high status. Contains custom card, silver carving knife, wooden cutting platform, and selected exotic delicacies picked only for standard elite grading.',
    isFeatured: false,
    isNew: false,
    unit: 'Large Premium Chest',
    availability: 'In Stock',
    nutrition: {
      calories: 650,
      vitaminC: '250% DV',
      fiber: '22g',
      potassium: '1800mg'
    }
  },
  {
    id: 'box-2',
    name: 'Birthday Organic Harvest Fiesta',
    price: 75.00,
    rating: 4.8,
    reviewsCount: 45,
    image: 'https://images.unsplash.com/photo-1543157148-f68f2ea227ed?auto=format&fit=crop&w=600&q=80',
    category: 'baskets',
    description: 'Bright festive hand-woven wicker basket overflowed with certified sweet citrus, wild berries, and premium stone fruit.',
    detailedDescription: 'Comes wrapped in non-static luxury biodegradable silk paper with a happy birthday card. Perfectly balances energetic citrus bursts with sweet, decadent berry varieties for maximum birthday cheer.',
    isFeatured: false,
    isNew: true,
    unit: 'Festive Woven Basket',
    availability: 'In Stock',
    nutrition: {
      calories: 450,
      vitaminC: '180% DV',
      fiber: '15g',
      potassium: '1200mg'
    }
  },
  {
    id: 'box-3',
    name: 'Imperial Golden Festival Hamper',
    price: 110.00,
    rating: 5.0,
    reviewsCount: 22,
    image: 'https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=600&q=80',
    category: 'baskets',
    description: 'Premium rich dark hamper curated with golden citrus, award-winning avocados, imported table grapes, and pristine pomegranates.',
    detailedDescription: 'Designed explicitly for holiday and national festival gifting. Includes beautiful handpicked red pomegranates and gold foil accents to inspire luxury, wealth, and wellness in the household.',
    isFeatured: false,
    isNew: false,
    unit: 'Imperial Golden Box',
    availability: 'In Stock',
    nutrition: {
      calories: 520,
      vitaminC: '220% DV',
      fiber: '18g',
      potassium: '1450mg'
    }
  },
  {
    id: 'box-4',
    name: 'Royal Wedding Orchard Collection',
    price: 185.00,
    originalPrice: 199.99,
    rating: 4.9,
    reviewsCount: 19,
    image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80',
    category: 'baskets',
    description: 'Exquisite, tiered luxurious presentation box enclosing rare white-pulp fruits, red berries, and select tropical varieties.',
    detailedDescription: 'Curated by expert bridal dietitians to serve 8-10 guests. Features majestic floral displays and gold ribbons, elevating any high-end wedding reception or bridal suite snack station.',
    isFeatured: false,
    isNew: true,
    unit: 'Tiered Gift Display Set',
    availability: 'Limited Stock',
    nutrition: {
      calories: 890,
      vitaminC: '400% DV',
      fiber: '30g',
      potassium: '2400mg'
    }
  },
  {
    id: 'box-5',
    name: 'Supreme Emperor Fruit Hamper',
    price: 95.00,
    rating: 4.8,
    reviewsCount: 39,
    image: 'https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=600&q=80',
    category: 'baskets',
    description: 'Generously loaded hamper housing premium, hand-graded organic fruits, fresh walnuts, and golden honey jar.',
    detailedDescription: 'Perfect get-well-soon or celebratory gesture. Packs a premium natural honey jar alongside the season’s sweetest pineapples, kiwis, and structural crimson grapes.',
    isFeatured: false,
    isNew: false,
    unit: 'Empower Wicker Trunk',
    availability: 'In Stock',
    nutrition: {
      calories: 610,
      vitaminC: '190% DV',
      fiber: '16g',
      potassium: '1100mg'
    }
  }
];

export const sampleReviews: Review[] = [
  {
    id: 'r-1',
    userName: 'Sophia Montgomery',
    rating: 5,
    comment: 'The Alphonso mangoes arrived in immaculate condition! No bruises, and the smell was absolutely dreamlike. Outstanding packaging and incredible taste. Well worth the price.',
    date: '2026-06-12',
    verified: true,
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 'r-2',
    userName: 'Alexander Vance',
    rating: 5,
    comment: 'Impressed by the fast delivery. Sourced the Royal Dragon Fruit and Avocado and they were at perfect ripeness. Golden Fruits is now my go-to premium online grocery.',
    date: '2026-06-18',
    verified: true,
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 'r-3',
    userName: 'Eleanor Sterling',
    rating: 4,
    comment: 'The Imperial Golden Festival Hamper was an absolute showstopper for our corporate luncheon. Beautifully curated fruits. Subtracted one star just because the berries had minor nesting shifts, but taste was stellar.',
    date: '2026-06-19',
    verified: true,
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80'
  }
];
