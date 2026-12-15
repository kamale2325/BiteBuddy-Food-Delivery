import { Restaurant, MenuItem, Coupon, User, Review } from '../types';

export const CATEGORIES = [
  { id: 'pizza', name: 'Pizza', icon: '🍕' },
  { id: 'burger', name: 'Burger', icon: '🍔' },
  { id: 'biryani', name: 'Biryani', icon: '🍛' },
  { id: 'south-indian', name: 'South Indian', icon: '🫓' },
  { id: 'north-indian', name: 'North Indian', icon: '🫓' },
  { id: 'chinese', name: 'Chinese', icon: '🥢' },
  { id: 'desserts', name: 'Desserts', icon: '🍰' },
  { id: 'ice-cream', name: 'Ice Cream', icon: '🍨' },
  { id: 'juices', name: 'Juices', icon: '🥤' },
  { id: 'shawarma', name: 'Shawarma', icon: '🌯' },
  { id: 'sandwich', name: 'Sandwich', icon: '🥪' },
  { id: 'cakes', name: 'Cakes', icon: '🎂' },
  { id: 'coffee', name: 'Coffee', icon: '☕' },
  { id: 'tea', name: 'Tea', icon: '🍵' },
  { id: 'rolls', name: 'Rolls', icon: '🫔' },
  { id: 'momos', name: 'Momos', icon: '🥟' }
] as const;

export const COUPONS: Coupon[] = [
  { code: '50OFF', discountType: 'percentage', value: 50, minOrder: 300, description: '50% OFF up to ₹150 | Use code 50OFF' },
  { code: 'FREEDEL', discountType: 'fixed', value: 0, minOrder: 199, description: 'FREE Delivery on orders above ₹199' },
  { code: 'FLAT150', discountType: 'fixed', value: 150, minOrder: 500, description: 'Flat ₹150 OFF on orders above ₹500' },
  { code: 'BOGO', discountType: 'percentage', value: 50, minOrder: 400, description: 'Buy 1 Get 1 Free | 50% discount on BOGO items' },
  { code: 'FESTIVAL', discountType: 'fixed', value: 100, minOrder: 350, description: 'Flat ₹100 OFF | Festive Special' }
];

export const MOCK_USER: User = {
  name: 'Rahul Sharma',
  email: 'rahul.sharma@example.com',
  phone: '+91 98765 43210',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
  addresses: [
    {
      id: 'addr-1',
      label: 'Home',
      addressLine: 'Apt 402, Block C, Green Glen Layout, Bellandur',
      city: 'Bengaluru',
      pinCode: '560103',
      isDefault: true
    },
    {
      id: 'addr-2',
      label: 'Work',
      addressLine: 'Ramanujan IT City, Taramani',
      city: 'Chennai',
      pinCode: '600113',
      isDefault: false
    }
  ],
  favorites: ['rest-1', 'rest-4', 'rest-7']
};

const MOCK_REVIEWS: Review[] = [
  { id: 'rev-1', userName: 'Ananya R.', rating: 5, comment: 'Absolutely delicious! The packaging was secure and food was hot.', date: '2026-07-05' },
  { id: 'rev-2', userName: 'Siddharth M.', rating: 4, comment: 'Tasted great, but delivery took slightly longer than expected.', date: '2026-07-04' },
  { id: 'rev-3', userName: 'Priya K.', rating: 5, comment: 'A regular customer here. Quality is consistent and portions are generous.', date: '2026-07-02' },
  { id: 'rev-4', userName: 'Rohit S.', rating: 3.5, comment: 'Decent food. Could be slightly less spicy. Overall okay experience.', date: '2026-06-30' },
  { id: 'rev-5', userName: 'Vikram A.', rating: 4.5, comment: 'One of the best in town. Highly recommend their specials!', date: '2026-06-28' }
];

// Helper to get category icon/name
const getCategoryDetails = (catId: string) => {
  return CATEGORIES.find(c => c.id === catId) || CATEGORIES[0];
};

// Base recipe/item pool per category to dynamically build menu
const ITEM_POOL: Record<string, { name: string; desc: string; price: number; veg: boolean; isDishe?: boolean }[]> = {
  pizza: [
    { name: 'Margherita Pizza', desc: 'Classic delight with 100% real mozzarella cheese and fresh basil.', price: 239, veg: true },
    { name: 'Double Cheese Margherita', desc: 'Double the cheese, double the fun! Liquid cheese injections with loaded mozzarella.', price: 349, veg: true },
    { name: 'Veggie Supreme Pizza', desc: 'Onion, capsicum, mushroom, corn, black olives, and jalapenos on a fresh hand-tossed crust.', price: 429, veg: true },
    { name: 'Paneer Tikka Pizza', desc: 'Spiced paneer chunks, red paprika, and onions with tandoori mayo drizzle.', price: 449, veg: true },
    { name: 'Spicy Triple Tango', desc: 'Golden corn, red paprika, jalapeno, and double paneer with spicy herb sprinkle.', price: 399, veg: true },
    { name: 'Chicken Tikka Pizza', desc: 'Tandoori chicken tikka, onion, and red paprika on a cheese-burst base.', price: 499, veg: false },
    { name: 'Pepperoni Classic Pizza', desc: 'Rich tomato sauce, loaded mozzarella, and spicy chicken pepperoni slices.', price: 549, veg: false },
    { name: 'BBQ Chicken Delight', desc: 'Barbecue chicken strips, sliced mushrooms, and onions on a classic crust.', price: 489, veg: false },
    { name: 'Garlic Breadsticks', desc: 'Baked to a golden brown, flavored with garlic butter and herbs.', price: 119, veg: true },
    { name: 'Stuffed Garlic Bread', desc: 'Freshly baked garlic bread stuffed with sweet corn, jalapenos, and mozzarella.', price: 159, veg: true }
  ],
  burger: [
    { name: 'Classic Veg Burger', desc: 'Crispy veg patty, fresh lettuce, tomato, onions, and signature burger sauce.', price: 99, veg: true },
    { name: 'Double Cheese Veg Burger', desc: 'Two crispy veg patties with double layers of melted cheddar cheese.', price: 159, veg: true },
    { name: 'Spicy Paneer Burger', desc: 'Thick paneer slice batter-fried, dipped in spicy dressing with lettuce and onions.', price: 189, veg: true },
    { name: 'Crispy Chicken Burger', desc: 'Tender chicken breast patty fried crisp, served with mayo and pickles.', price: 149, veg: false },
    { name: 'Grilled Chicken Whopper', desc: 'Flame-grilled chicken patty, lettuce, tomatoes, creamy mayo, and tangy pickles.', price: 199, veg: false },
    { name: 'Mexican Cheese Chicken Burger', desc: 'Spicy grilled chicken patty loaded with jalapenos, salsa, and cheese sauce.', price: 229, veg: false },
    { name: 'Tandoori Aloo Tikki Burger', desc: 'Crispy potato patty with tandoori spices and spicy mint chutney sauce.', price: 89, veg: true },
    { name: 'Cheesy French Fries', desc: 'Golden fries loaded with warm cheese sauce and jalapeño bits.', price: 129, veg: true },
    { name: 'Crispy Onion Rings', desc: 'Thick-cut onion rings battered and fried to crispy perfection.', price: 109, veg: true }
  ],
  biryani: [
    { name: 'Hyderabadi Veg Biryani', desc: 'Fragrant basmati rice cooked on dum with mixed vegetables, saffron, and spices.', price: 229, veg: true },
    { name: 'Paneer Dum Biryani', desc: 'Fresh paneer cubes marinated in spices, layered with long-grain basmati rice.', price: 259, veg: true },
    { name: 'Chicken Dum Biryani', desc: 'Classic Hyderabadi chicken biryani cooked on slow dum, served with mirchi ka salan.', price: 299, veg: false },
    { name: 'Special Chicken Boneless Biryani', desc: 'Flavorful basmati rice served with spicy, deep-fried boneless chicken chunks.', price: 329, veg: false },
    { name: 'Royal Mutton Biryani', desc: 'Tender mutton pieces slow-cooked with basmati rice, aromatic spices, and ghee.', price: 399, veg: false },
    { name: 'Egg Dum Biryani', desc: 'Boiled eggs marinated in spiced gravy, cooked with fragrant basmati rice.', price: 219, veg: false },
    { name: 'Kabab Biryani Feast', desc: 'Fragrant biryani rice topped with juicy chicken seekh kababs.', price: 349, veg: false },
    { name: 'Chicken Tikka Biryani', desc: 'Clay-oven roasted chicken tikka layered with rich spiced rice.', price: 339, veg: false }
  ],
  'south-indian': [
    { name: 'Classic Masala Dosa', desc: 'Thin rice crepe filled with spiced potato mash, served with sambar and chutneys.', price: 109, veg: true },
    { name: 'Ghee Roast Plain Dosa', desc: 'Crispy crepe roasted with pure desi ghee. Fragrant and delicious.', price: 129, veg: true },
    { name: 'Cheese Garlic Dosa', desc: 'Crispy dosa loaded with cheese, garlic, and fresh herbs.', price: 159, veg: true },
    { name: 'Mysore Masala Dosa', desc: 'Spicy red chutney spread inside a crispy dosa filled with potato mash.', price: 139, veg: true },
    { name: 'Steamed Idli (2 Pcs)', desc: 'Soft and fluffy steamed rice-lentil cakes, served with sambar and podi.', price: 69, veg: true },
    { name: 'Crispy Medu Vada (2 Pcs)', desc: 'Crispy fried lentil donuts served with coconut chutney and hot sambar.', price: 79, veg: true },
    { name: 'Onion Tomato Uttapam', desc: 'Thick rice pancake topped with chopped onions, tomatoes, and green chillies.', price: 119, veg: true },
    { name: 'Rava Onion Masala Dosa', desc: 'Crispy, lacy crepe made from semolina, loaded with onions and potatoes.', price: 149, veg: true },
    { name: 'Sweet Pongal / Ven Pongal', desc: 'Rice and yellow lentil dish cooked with ghee, pepper, cumin, and cashews.', price: 99, veg: true }
  ],
  'north-indian': [
    { name: 'Paneer Butter Masala', desc: 'Cottage cheese cubes in a rich, creamy, tomato-butter gravy.', price: 249, veg: true },
    { name: 'Butter Chicken Classic', desc: 'Tandoori grilled chicken in a creamy, velvety tomato and butter gravy.', price: 299, veg: false },
    { name: 'Dal Makhani', desc: 'Black lentils slow-cooked overnight with cream, butter, and mild spices.', price: 199, veg: true },
    { name: 'Kadai Paneer', desc: 'Paneer tossed with bell peppers, onions, and freshly ground kadai spices.', price: 239, veg: true },
    { name: 'Shahi Paneer Korma', desc: 'Soft paneer in a luxurious cashew-onion sweet gravy with cardamom flavor.', price: 259, veg: true },
    { name: 'Tandoori Chicken (Half)', desc: 'Chicken marinated in yogurt and spices, roasted in a traditional clay oven.', price: 279, veg: false },
    { name: 'Garlic Naan (1 Pc)', desc: 'Soft leavened flatbread topped with minced garlic and butter.', price: 59, veg: true },
    { name: 'Butter Naan (1 Pc)', desc: 'Leavened clay oven flatbread generously brushed with butter.', price: 49, veg: true },
    { name: 'Tandoori Roti (1 Pc)', desc: 'Whole wheat flatbread baked in the tandoor.', price: 25, veg: true },
    { name: 'Chole Bhature Special', desc: 'Spicy chickpea curry served with two large fluffy fried breads.', price: 169, veg: true }
  ],
  chinese: [
    { name: 'Veg Hakka Noodles', desc: 'Stir-fried noodles tossed with crunchiest cabbage, carrots, and spring onion.', price: 169, veg: true },
    { name: 'Chicken Hakka Noodles', desc: 'Stir-fried noodles with chicken shreds, eggs, and mixed vegetables.', price: 199, veg: false },
    { name: 'Veg Fried Rice', desc: 'Wok-tossed basmati rice with finely chopped veggies and dark soy sauce.', price: 159, veg: true },
    { name: 'Chicken Fried Rice', desc: 'Fluffy rice tossed with egg, tender chicken, and spring onions.', price: 189, veg: false },
    { name: 'Gobi Manchurian Dry', desc: 'Crispy cauliflower florets tossed in a sweet, spicy, and tangy sauce.', price: 179, veg: true },
    { name: 'Paneer Chilli Dry', desc: 'Paneer cubes tossed with bell peppers and green chillies in soy sauce.', price: 219, veg: true },
    { name: 'Chilli Chicken Gravy', desc: 'Batter-fried chicken chunks in a rich spicy garlic-soy gravy.', price: 249, veg: false },
    { name: 'Crispy Veg Spring Rolls', desc: 'Crispy rolls filled with seasoned stir-fried vegetables, served with sweet chili sauce.', price: 139, veg: true }
  ],
  desserts: [
    { name: 'Gulab Jamun (2 Pcs)', desc: 'Warm milk-solid dumplings dipped in cardamom flavored sugar syrup.', price: 69, veg: true },
    { name: 'Moong Dal Halwa', desc: 'Rich lentil dessert cooked with lots of ghee, milk, and dry fruits.', price: 119, veg: true },
    { name: 'Chocolate Lava Cake', desc: 'Warm chocolate cake with a molten chocolate core that flows out.', price: 99, veg: true },
    { name: 'Sizzling Brownie', desc: 'Hot chocolate walnut brownie served on a sizzler plate (perfect with ice cream).', price: 149, veg: true },
    { name: 'Rasgulla (2 Pcs)', desc: 'Soft and spongy cottage cheese balls soaked in light sugar syrup.', price: 59, veg: true }
  ],
  'ice-cream': [
    { name: 'Vanilla Ice Cream Tub (500ml)', desc: 'Classic, creamy vanilla ice cream made with real vanilla extract.', price: 199, veg: true },
    { name: 'Belgian Chocolate Tub (500ml)', desc: 'Rich, dark Belgian chocolate ice cream studded with chocolate shavings.', price: 299, veg: true },
    { name: 'Alphonso Mango Tub (500ml)', desc: 'Creamy mango ice cream loaded with pure Alphonso mango pulp.', price: 249, veg: true },
    { name: 'Butterscotch Gold (Double Scoop)', desc: 'Creamy butterscotch ice cream topped with crunchy cashew praline.', price: 119, veg: true },
    { name: 'Death by Chocolate Sundae', desc: 'Three scoops of chocolate ice cream, brownie chunks, fudge sauce, and nuts.', price: 199, veg: true }
  ],
  juices: [
    { name: 'Fresh Orange Juice', desc: 'Freshly squeezed sweet oranges, loaded with Vitamin C. No sugar added.', price: 89, veg: true },
    { name: 'Watermelon Cooler', desc: 'Fresh watermelon juice blended with mint leaves and a hint of lime.', price: 79, veg: true },
    { name: 'Tropical Pineapple Juice', desc: 'Freshly extracted sweet pineapple juice, chilled and refreshing.', price: 89, veg: true },
    { name: 'Mango Shake', desc: 'Thick milkshake blended with fresh mango pulp and vanilla ice cream.', price: 119, veg: true },
    { name: 'Choco Banana Shake', desc: 'Creamy banana milkshake flavored with rich Hershey chocolate syrup.', price: 109, veg: true },
    { name: 'Premium Cold Coffee', desc: 'Rich espresso shot blended with chilled milk and a scoop of vanilla ice cream.', price: 129, veg: true }
  ],
  shawarma: [
    { name: 'Classic Chicken Shawarma', desc: 'Slow-roasted chicken shredded and wrapped in pita bread with garlic mayo and pickles.', price: 139, veg: false },
    { name: 'Whole Wheat Chicken Shawarma', desc: 'Tender chicken shawarma wrapped in healthy whole wheat khubz.', price: 149, veg: false },
    { name: 'Spicy Cheese Chicken Shawarma', desc: 'Classic chicken shawarma loaded with extra cheese and spicy harissa sauce.', price: 169, veg: false },
    { name: 'Falafel Hummus Roll', desc: 'Crispy chickpea falafels with garlic hummus and vegetables in pita.', price: 119, veg: true }
  ],
  sandwich: [
    { name: 'Veg Club Sandwich', desc: 'Double-decker sandwich with cucumber, tomato, potato, cheese, and green chutney.', price: 99, veg: true },
    { name: 'Paneer Tikka Sandwich', desc: 'Grilled sandwich stuffed with spiced paneer tikka, onions, and mint mayo.', price: 139, veg: true },
    { name: 'Corn & Cheese Grilled Sandwich', desc: 'Golden sweet corn, mozzarella, and cheddar cheese grilled to perfection.', price: 119, veg: true },
    { name: 'Chicken Club Sandwich', desc: 'Double-decker loaded with grilled chicken breast, boiled egg, lettuce, and mayo.', price: 169, veg: false }
  ],
  cakes: [
    { name: 'Black Forest Cake (Half Kg)', desc: 'Classic chocolate cake layered with whipped cream, cherries, and chocolate flakes.', price: 399, veg: true },
    { name: 'Red Velvet Cheese Cake (Half Kg)', desc: 'Rich red velvet layers filled with creamy cream-cheese frosting.', price: 549, veg: true },
    { name: 'Chocolate Truffle Cake (Half Kg)', desc: 'Dense chocolate sponge layered with smooth dark chocolate ganache.', price: 449, veg: true },
    { name: 'Butterscotch Crunch Cake (Half Kg)', desc: 'Soft sponge with butterscotch cream and crunchy butterscotch butterscotch nuts.', price: 379, veg: true }
  ],
  coffee: [
    { name: 'Hot Cappuccino', desc: 'Rich espresso shot topped with hot frothed milk and cocoa powder dusting.', price: 139, veg: true },
    { name: 'Cafe Latte', desc: 'Double shot of espresso with steamed milk and a thin layer of microfoam.', price: 149, veg: true },
    { name: 'Iced Caramel Macchiato', desc: 'Chilled milk, vanilla syrup, and ice marked with espresso and caramel drizzle.', price: 189, veg: true },
    { name: 'Classic Frappe', desc: 'Rich coffee blended with milk, sugar, ice, and vanilla ice cream.', price: 169, veg: true }
  ],
  tea: [
    { name: 'Adrak Elaichi Chai', desc: 'Traditional Indian milk tea brewed with fresh ginger and cardamom.', price: 39, veg: true },
    { name: 'Masala Chai Flask', desc: 'Strong tea brewed with aromatic Indian spices, serves 3-4 cups.', price: 119, veg: true },
    { name: 'Honey Lemon Green Tea', desc: 'Light and refreshing antioxidant-rich green tea with lemon and honey.', price: 59, veg: true },
    { name: 'Cutting Chai (Set of 2)', desc: 'Strong cutting chai served in traditional small glasses.', price: 59, veg: true }
  ],
  rolls: [
    { name: 'Double Egg Roll', desc: 'Flaky paratha layered with double eggs, onions, green chillies, and lemon juice.', price: 89, veg: false },
    { name: 'Single Chicken Roll', desc: 'Spiced chicken chunks loaded with onion salad wrapped in a thin paratha.', price: 119, veg: false },
    { name: 'Double Chicken Double Egg Roll', desc: 'The ultimate roll! Double chicken and double egg wrapped in flaky flatbread.', price: 159, veg: false },
    { name: 'Paneer Kathi Roll', desc: 'Chunks of paneer sautéed in spices, stuffed inside a soft flatbread roll.', price: 109, veg: true }
  ],
  momos: [
    { name: 'Veg Steamed Momos (8 Pcs)', desc: 'Steamed dumplings stuffed with finely minced mixed vegetables.', price: 109, veg: true },
    { name: 'Chicken Fried Momos (8 Pcs)', desc: 'Crispy fried dumplings stuffed with spiced minced chicken, served with spicy dip.', price: 149, veg: false },
    { name: 'Paneer Tandoori Momos (8 Pcs)', desc: 'Momos stuffed with paneer, marinated in red tandoori masala and baked in clay oven.', price: 159, veg: true },
    { name: 'Schezwan Chicken Momos (8 Pcs)', desc: 'Steamed chicken momos tossed in fiery, spicy Schezwan sauce.', price: 169, veg: false }
  ]
};

// Generates a menu of 15 items for a restaurant deterministically based on its cuisines
const generateMenu = (restaurantId: string, cuisines: string[]): MenuItem[] => {
  const menu: MenuItem[] = [];
  const cuisinesMapped = cuisines.map(c => c.toLowerCase().replace(' ', '-'));
  
  // Collect matching categories from item pool
  let matchingCategories = Object.keys(ITEM_POOL).filter(cat => 
    cuisinesMapped.some(c => c.includes(cat) || cat.includes(c))
  );

  // If no direct matching categories, fall back to general categories
  if (matchingCategories.length === 0) {
    matchingCategories = ['north-indian', 'chinese', 'desserts'];
  }

  let itemIdCounter = 1;
  const targetItemCount = 15; // Target items per restaurant

  // Round-robin selection of items from the matching categories
  while (menu.length < targetItemCount) {
    for (const catId of matchingCategories) {
      if (menu.length >= targetItemCount) break;

      const pool = ITEM_POOL[catId];
      if (!pool || pool.length === 0) continue;

      // Predictable indexing based on restaurantId and itemIdCounter
      const hash = (restaurantId.charCodeAt(restaurantId.length - 1) || 0) + itemIdCounter;
      const poolIndex = hash % pool.length;
      const baseItem = pool[poolIndex];

      // Avoid duplicate items in the menu
      const isDuplicate = menu.some(item => item.name === baseItem.name);
      if (isDuplicate && menu.length < targetItemCount && itemIdCounter < 50) {
        itemIdCounter++;
        continue;
      }

      // Premium stock photos using unsplash matching queries or random picsum
      const seedName = encodeURIComponent(baseItem.name.replace(/\s+/g, '-').toLowerCase());
      // Create beautiful, category-specific food images
      const image = `https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=80&sig=${seedName}`; 
      // Fallback/direct photos to ensure variety and beauty
      const foodImagesMap: Record<string, string> = {
        'margherita-pizza': 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500&auto=format&fit=crop&q=80',
        'veggie-supreme-pizza': 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=80',
        'classic-veg-burger': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=80',
        'crispy-chicken-burger': 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?w=500&auto=format&fit=crop&q=80',
        'chicken-dum-biryani': 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=80',
        'royal-mutton-biryani': 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=500&auto=format&fit=crop&q=80',
        'classic-masala-dosa': 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500&auto=format&fit=crop&q=80',
        'paneer-butter-masala': 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500&auto=format&fit=crop&q=80',
        'butter-chicken-classic': 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500&auto=format&fit=crop&q=80',
        'veg-hakka-noodles': 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&auto=format&fit=crop&q=80',
        'chocolate-lava-cake': 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=80',
        'belgian-chocolate-tub': 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500&auto=format&fit=crop&q=80',
        'fresh-orange-juice': 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=500&auto=format&fit=crop&q=80',
        'hot-cappuccino': 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500&auto=format&fit=crop&q=80',
        'masala-chai-flask': 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&auto=format&fit=crop&q=80',
        'veg-steamed-momos': 'https://images.unsplash.com/photo-1625220194771-7ebedd0b7a1c?w=500&auto=format&fit=crop&q=80'
      };

      const key = baseItem.name.replace(/\s+/g, '-').toLowerCase();
      const imageUrl = foodImagesMap[key] || image;

      menu.push({
        id: `${restaurantId}-item-${itemIdCounter}`,
        name: baseItem.name,
        description: baseItem.desc,
        price: baseItem.price,
        image: imageUrl,
        veg: baseItem.veg,
        bestseller: itemIdCounter % 4 === 0, // Mark every 4th item as bestseller
        rating: +(4.0 + (hash % 10) / 10).toFixed(1), // Rating between 4.0 and 4.9
        reviewsCount: (hash * 3) % 250 + 10,
        category: getCategoryDetails(catId).name
      });
      itemIdCounter++;
    }
    
    // Safety break if we run out of iterations (should not happen)
    if (itemIdCounter > 100) break;
  }

  return menu;
};

// 20 restaurants details with realistic data
export const MOCK_RESTAURANTS: Restaurant[] = [
  {
    id: 'rest-1',
    name: "La Pinoz Pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=80",
    rating: 4.3,
    deliveryTime: 25,
    distance: 2.4,
    cuisines: ["Pizza", "Fast Food", "Italian"],
    priceForTwo: 350,
    offerBadge: "50% OFF up to ₹100",
    veg: false,
    featured: true,
    reviews: MOCK_REVIEWS,
    menu: []
  },
  {
    id: 'rest-2',
    name: "Burger House",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80",
    rating: 4.5,
    deliveryTime: 20,
    distance: 1.8,
    cuisines: ["Burger", "Sandwich", "Fast Food"],
    priceForTwo: 250,
    offerBadge: "Buy 1 Get 1 Free",
    veg: false,
    featured: true,
    reviews: MOCK_REVIEWS,
    menu: []
  },
  {
    id: 'rest-3',
    name: "Biryani Zone",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&auto=format&fit=crop&q=80",
    rating: 4.4,
    deliveryTime: 30,
    distance: 3.5,
    cuisines: ["Biryani", "North Indian"],
    priceForTwo: 400,
    offerBadge: "Flat ₹150 OFF",
    veg: false,
    featured: true,
    reviews: MOCK_REVIEWS,
    menu: []
  },
  {
    id: 'rest-4',
    name: "Saravana Bhavan Pure Veg",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600&auto=format&fit=crop&q=80",
    rating: 4.6,
    deliveryTime: 18,
    distance: 1.2,
    cuisines: ["South Indian", "Pure Veg"],
    priceForTwo: 180,
    offerBadge: "FREE Delivery",
    veg: true,
    featured: true,
    reviews: MOCK_REVIEWS,
    menu: []
  },
  {
    id: 'rest-5',
    name: "Peshawri North Indian",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&auto=format&fit=crop&q=80",
    rating: 4.7,
    deliveryTime: 40,
    distance: 4.8,
    cuisines: ["North Indian", "Mughlai"],
    priceForTwo: 600,
    offerBadge: "Flat ₹100 OFF",
    veg: false,
    featured: true,
    reviews: MOCK_REVIEWS,
    menu: []
  },
  {
    id: 'rest-6',
    name: "Beijing Chinese Bistro",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600&auto=format&fit=crop&q=80",
    rating: 4.2,
    deliveryTime: 28,
    distance: 2.9,
    cuisines: ["Chinese", "Momos"],
    priceForTwo: 300,
    offerBadge: "30% OFF up to ₹75",
    veg: false,
    featured: false,
    reviews: MOCK_REVIEWS,
    menu: []
  },
  {
    id: 'rest-7',
    name: "Sweet Truth Desserts",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=80",
    rating: 4.5,
    deliveryTime: 22,
    distance: 2.1,
    cuisines: ["Desserts", "Cakes"],
    priceForTwo: 200,
    offerBadge: "50% OFF | Code 50OFF",
    veg: true,
    featured: true,
    reviews: MOCK_REVIEWS,
    menu: []
  },
  {
    id: 'rest-8',
    name: "Baskin Robbins",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&auto=format&fit=crop&q=80",
    rating: 4.6,
    deliveryTime: 15,
    distance: 1.5,
    cuisines: ["Ice Cream", "Desserts"],
    priceForTwo: 250,
    offerBadge: "Buy 1 Get 1 Free",
    veg: true,
    featured: false,
    reviews: MOCK_REVIEWS,
    menu: []
  },
  {
    id: 'rest-9',
    name: "Subway Healthy Sandwiches",
    image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=600&auto=format&fit=crop&q=80",
    rating: 4.1,
    deliveryTime: 24,
    distance: 2.5,
    cuisines: ["Sandwich", "Fast Food", "Juices"],
    priceForTwo: 300,
    offerBadge: "10% OFF on Salad Bowls",
    veg: false,
    featured: false,
    reviews: MOCK_REVIEWS,
    menu: []
  },
  {
    id: 'rest-10',
    name: "The Shawarma & Roll Co.",
    image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=600&auto=format&fit=crop&q=80",
    rating: 4.3,
    deliveryTime: 20,
    distance: 1.9,
    cuisines: ["Shawarma", "Rolls", "Fast Food"],
    priceForTwo: 180,
    offerBadge: "Flat ₹50 OFF",
    veg: false,
    featured: false,
    reviews: MOCK_REVIEWS,
    menu: []
  },
  {
    id: 'rest-11',
    name: "Starbucks Coffee",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&auto=format&fit=crop&q=80",
    rating: 4.5,
    deliveryTime: 19,
    distance: 2.2,
    cuisines: ["Coffee", "Sandwich"],
    priceForTwo: 500,
    offerBadge: "Free Cookie on orders above ₹400",
    veg: true,
    featured: false,
    reviews: MOCK_REVIEWS,
    menu: []
  },
  {
    id: 'rest-12',
    name: "Chai Point Snacks",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&auto=format&fit=crop&q=80",
    rating: 4.4,
    deliveryTime: 15,
    distance: 1.1,
    cuisines: ["Tea", "Fast Food"],
    priceForTwo: 120,
    offerBadge: "FREE Delivery",
    veg: true,
    featured: false,
    reviews: MOCK_REVIEWS,
    menu: []
  },
  {
    id: 'rest-13',
    name: "Wow! Momo",
    image: "https://images.unsplash.com/photo-1625220194771-7ebedd0b7a1c?w=600&auto=format&fit=crop&q=80",
    rating: 4.2,
    deliveryTime: 26,
    distance: 3.1,
    cuisines: ["Momos", "Chinese"],
    priceForTwo: 200,
    offerBadge: "50% OFF | Code 50OFF",
    veg: false,
    featured: false,
    reviews: MOCK_REVIEWS,
    menu: []
  },
  {
    id: 'rest-14',
    name: "Domino's Pizza Classic",
    image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=600&auto=format&fit=crop&q=80",
    rating: 4.4,
    deliveryTime: 25,
    distance: 2.0,
    cuisines: ["Pizza", "Fast Food"],
    priceForTwo: 400,
    offerBadge: "Flat ₹125 OFF",
    veg: false,
    featured: true,
    reviews: MOCK_REVIEWS,
    menu: []
  },
  {
    id: 'rest-15',
    name: "McDonald's Fast Food",
    image: "https://images.unsplash.com/photo-1582196016295-f8c894d37922?w=600&auto=format&fit=crop&q=80",
    rating: 4.3,
    deliveryTime: 18,
    distance: 1.4,
    cuisines: ["Burger", "Fast Food"],
    priceForTwo: 300,
    offerBadge: "2 Free Burger on orders above ₹500",
    veg: false,
    featured: true,
    reviews: MOCK_REVIEWS,
    menu: []
  },
  {
    id: 'rest-16',
    name: "Haldiram's Sweets & Restaurant",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=80",
    rating: 4.5,
    deliveryTime: 35,
    distance: 4.0,
    cuisines: ["North Indian", "South Indian", "Desserts", "Pure Veg"],
    priceForTwo: 300,
    offerBadge: "20% OFF | Code FESTIVAL",
    veg: true,
    featured: true,
    reviews: MOCK_REVIEWS,
    menu: []
  },
  {
    id: 'rest-17',
    name: "Juice Lounge & Shakes",
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=600&auto=format&fit=crop&q=80",
    rating: 4.0,
    deliveryTime: 20,
    distance: 2.3,
    cuisines: ["Juices", "Desserts"],
    priceForTwo: 150,
    offerBadge: "FREE Delivery above ₹150",
    veg: true,
    featured: false,
    reviews: MOCK_REVIEWS,
    menu: []
  },
  {
    id: 'rest-18',
    name: "The Cake Zone Special",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=80",
    rating: 4.4,
    deliveryTime: 30,
    distance: 3.8,
    cuisines: ["Cakes", "Desserts"],
    priceForTwo: 450,
    offerBadge: "Flat ₹150 OFF",
    veg: true,
    featured: false,
    reviews: MOCK_REVIEWS,
    menu: []
  },
  {
    id: 'rest-19',
    name: "Keventers Milkshakes",
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=600&auto=format&fit=crop&q=80",
    rating: 4.5,
    deliveryTime: 20,
    distance: 2.6,
    cuisines: ["Ice Cream", "Juices"],
    priceForTwo: 250,
    offerBadge: "Buy 1 Get 1 Free | BOGO",
    veg: true,
    featured: false,
    reviews: MOCK_REVIEWS,
    menu: []
  },
  {
    id: 'rest-20',
    name: "Rolls on Wheels",
    image: "https://images.unsplash.com/photo-1626700051175-6518c4793f4f?w=600&auto=format&fit=crop&q=80",
    rating: 4.1,
    deliveryTime: 22,
    distance: 2.7,
    cuisines: ["Rolls", "Fast Food"],
    priceForTwo: 160,
    offerBadge: "FREE Delivery",
    veg: false,
    featured: false,
    reviews: MOCK_REVIEWS,
    menu: []
  }
];

// Populate the menu for each restaurant
MOCK_RESTAURANTS.forEach(restaurant => {
  restaurant.menu = generateMenu(restaurant.id, restaurant.cuisines);
});

// Construct initial mock orders for user profile
export const MOCK_ORDERS = [
  {
    id: 'ord-12345',
    restaurantId: 'rest-1',
    restaurantName: 'La Pinoz Pizza',
    restaurantImage: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=150&auto=format&fit=crop&q=80',
    items: [
      {
        menuItem: MOCK_RESTAURANTS[0].menu[0], // Margherita
        quantity: 2,
        restaurantId: 'rest-1',
        restaurantName: 'La Pinoz Pizza'
      },
      {
        menuItem: MOCK_RESTAURANTS[0].menu[1], // Garlic Bread
        quantity: 1,
        restaurantId: 'rest-1',
        restaurantName: 'La Pinoz Pizza'
      }
    ],
    subtotal: 597,
    deliveryFee: 30,
    gst: 107.46,
    platformFee: 5,
    discount: 150,
    grandTotal: 589.46,
    status: 'Delivered' as const,
    date: '2026-06-25 20:30',
    estimatedDeliveryTime: 'Delivered in 24 mins',
    deliveryAddress: MOCK_USER.addresses[0],
    paymentMethod: 'UPI / Credit Card'
  },
  {
    id: 'ord-67890',
    restaurantId: 'rest-4',
    restaurantName: 'Saravana Bhavan Pure Veg',
    restaurantImage: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=150&auto=format&fit=crop&q=80',
    items: [
      {
        menuItem: MOCK_RESTAURANTS[3].menu[0], // Dosa
        quantity: 3,
        restaurantId: 'rest-4',
        restaurantName: 'Saravana Bhavan Pure Veg'
      }
    ],
    subtotal: 327,
    deliveryFee: 0,
    gst: 58.86,
    platformFee: 5,
    discount: 50,
    grandTotal: 340.86,
    status: 'Delivered' as const,
    date: '2026-07-02 09:15',
    estimatedDeliveryTime: 'Delivered in 15 mins',
    deliveryAddress: MOCK_USER.addresses[0],
    paymentMethod: 'Cash on Delivery'
  }
];
