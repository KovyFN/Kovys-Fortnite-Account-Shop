import { useState } from "react";
import { ShoppingCart, Star, Shield, Zap, Users, TrendingUp } from "lucide-react";

export default function App() {
  const [tab, setTab] = useState("accounts");
  const [filter, setFilter] = useState("all");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [sortBy, setSortBy] = useState("price-low");

  const accounts = [
    {
      id: 1,
      name: "OG Skull Trooper Account",
      rarity: "rare",
      price: 120,
      skins: 45,
      vbucks: 500,
      rating: 4.8,
      reviews: 124,
      image: "🎃",
      verified: true,
      description: "Exclusive OG Skull Trooper with seasonal cosmetics",
    },
    {
      id: 2,
      name: "Renegade Raider + OG Skins",
      rarity: "og",
      price: 300,
      skins: 120,
      vbucks: 2000,
      rating: 4.9,
      reviews: 342,
      image: "⭐",
      verified: true,
      description: "Legendary OG account with Renegade Raider and rare pickaxes",
    },
    {
      id: 3,
      name: "Stacked Account (200+ Skins)",
      rarity: "stacked",
      price: 80,
      skins: 200,
      vbucks: 1000,
      rating: 4.7,
      reviews: 89,
      image: "💎",
      verified: true,
      description: "Massive skin collection with battle pass skins",
    },
    {
      id: 4,
      name: "Mythic Rare Bundle Account",
      rarity: "rare",
      price: 150,
      skins: 85,
      vbucks: 800,
      rating: 4.6,
      reviews: 67,
      image: "🔮",
      verified: true,
      description: "Rare mythic bundles with exclusive cosmetics",
    },
    {
      id: 5,
      name: "Season 1-3 Archive Account",
      rarity: "og",
      price: 250,
      skins: 95,
      vbucks: 1500,
      rating: 4.9,
      reviews: 156,
      image: "📜",
      verified: true,
      description: "Chapter 1 exclusive skins and battle pass rewards",
    },
    {
      id: 6,
      name: "Crystal Bundle Account",
      rarity: "rare",
      price: 95,
      skins: 60,
      vbucks: 600,
      rating: 4.5,
      reviews: 45,
      image: "💠",
      verified: false,
      description: "Beautiful cosmetic bundles with matching sets",
    },
  ];

  const boosting = [
    {
      id: 101,
      name: "Level Boost 1-100",
      price: 25,
      time: "3-5 days",
      rating: 4.8,
      reviews: 234,
      image: "🚀",
      description: "Fast leveling to unlock rewards and cosmetics",
    },
    {
      id: 102,
      name: "Ranked Arena Boost",
      price: 40,
      time: "2-3 days",
      rating: 4.7,
      reviews: 156,
      image: "🏆",
      description: "Reach your target rank in competitive arena",
    },
    {
      id: 103,
      name: "Win Boost (10 Wins)",
      price: 30,
      time: "Same day",
      rating: 4.9,
      reviews: 423,
      image: "🎯",
      description: "Guaranteed 10 victory royales by pro players",
    },
    {
      id: 104,
      name: "Battle Pass Completion",
      price: 45,
      time: "1-2 days",
      rating: 4.6,
      reviews: 89,
      image: "📦",
      description: "Complete current battle pass tier 100",
    },
    {
      id: 105,
      name: "Seasonal Challenges Pack",
      price: 35,
      time: "2 days",
      rating: 4.7,
      reviews: 120,
      image: "✨",
      description: "Complete all seasonal challenges and unlock rewards",
    },
    {
      id: 106,
      name: "Skin Trial Service",
      price: 50,
      time: "24 hours",
      rating: 4.8,
      reviews: 78,
      image: "👕",
      description: "Try out skins before purchasing - 24 hour trial",
    },
  ];

  const getSortedItems = (items) => {
    const sorted = [...items];
    switch (sortBy) {
      case "price-low":
        return sorted.sort((a, b) => a.price - b.price);
      case "price-high":
        return sorted.sort((a, b) => b.price - a.price);
      case "rating":
        return sorted.sort((a, b) => b.rating - a.rating);
      default:
        return sorted;
    }
  };

  const filteredAccounts =
    filter === "all"
      ? getSortedItems(accounts)
      : getSortedItems(accounts.filter((a) => a.rarity === filter));

  const sortedBoosting = getSortedItems(boosting);

  const addToCart = (item, type) => {
    setCart([...cart, { ...item, type, cartId: Date.now() }]);
  };

  const removeFromCart = (cartId) => {
    setCart(cart.filter((item) => item.cartId !== cartId));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-purple-950 to-black text-white">
      {/* HEADER */}
      <div className="relative bg-gradient-to-r from-purple-900 to-pink-900 p-8 border-b border-pink-500/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-300">
                Kovy's Fortnite Account Shop
              </h1>
              <p className="text-purple-200 mt-2 text-lg">
                Premium Accounts & Pro Boosting Services
              </p>
            </div>
            <button
              onClick={() => setShowCart(!showCart)}
              className="relative bg-pink-500 hover:bg-pink-600 text-black px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all"
            >
              <ShoppingCart size={24} />
              <span>{cart.length}</span>
            </button>
          </div>
        </div>
      </div>

      {/* STATS BAR */}
      <div className="bg-black/50 border-b border-purple-800 py-4">
        <div className="max-w-7xl mx-auto grid grid-cols-4 gap-4 px-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-pink-400">500+</div>
            <div className="text-purple-300 text-sm">Accounts Sold</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-pink-400">4.8★</div>
            <div className="text-purple-300 text-sm">Avg Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-pink-400">24/7</div>
            <div className="text-purple-300 text-sm">Support</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-pink-400">100%</div>
            <div className="text-purple-300 text-sm">Secure</div>
          </div>
        </div>
      </div>

      {/* TABS */}
      <div className="flex justify-center gap-4 mt-8 px-4">
        <button
          onClick={() => setTab("accounts")}
          className={`px-8 py-3 rounded-xl font-bold transition-all transform hover:scale-105 ${
            tab === "accounts"
              ? "bg-gradient-to-r from-pink-500 to-pink-600 text-black shadow-lg shadow-pink-500/50"
              : "bg-purple-900/50 hover:bg-purple-800"
          }`}
        >
          Fortnite Accounts
        </button>

        <button
          onClick={() => setTab("boosting")}
          className={`px-8 py-3 rounded-xl font-bold transition-all transform hover:scale-105 ${
            tab === "boosting"
              ? "bg-gradient-to-r from-pink-500 to-pink-600 text-black shadow-lg shadow-pink-500/50"
              : "bg-purple-900/50 hover:bg-purple-800"
          }`}
        >
          Boosting Services
        </button>
      </div>

      {/* FILTERS & SORT */}
      <div className="max-w-7xl mx-auto px-8 mt-8">
        {tab === "accounts" && (
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
            <div className="flex gap-2 flex-wrap justify-center">
              {["all", "rare", "og", "stacked"].map((type) => (
                <button
                  key={type}
                  onClick={() => setFilter(type)}
                  className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                    filter === type
                      ? "bg-purple-500 text-white shadow-lg shadow-purple-500/50"
                      : "bg-purple-950 hover:bg-purple-900"
                  }`}
                >
                  {type === "og" ? "OG" : type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 bg-purple-900 rounded-lg border border-purple-700 text-white font-bold cursor-pointer"
            >
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        )}
      </div>

      {/* SHOPPING CART SIDEBAR */}
      {showCart && (
        <div className="fixed right-0 top-0 h-screen w-96 bg-black border-l border-pink-500 p-6 overflow-y-auto z-50">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-pink-400">Shopping Cart</h2>
            <button
              onClick={() => setShowCart(false)}
              className="text-pink-400 hover:text-pink-300 text-2xl"
            >
              ✕
            </button>
          </div>

          {cart.length === 0 ? (
            <div className="text-center text-purple-300 py-12">
              <ShoppingCart size={48} className="mx-auto mb-4 opacity-50" />
              <p>Your cart is empty</p>
            </div>
          ) : (
            <>
              <div className="space-y-4 mb-6">
                {cart.map((item) => (
                  <div
                    key={item.cartId}
                    className="bg-purple-900/50 p-4 rounded-lg border border-purple-700"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-pink-300">{item.name}</h3>
                      <button
                        onClick={() => removeFromCart(item.cartId)}
                        className="text-red-400 hover:text-red-300"
                      >
                        ✕
                      </button>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-purple-300 text-sm">
                        {item.type === "accounts" ? `${item.skins} skins` : item.time}
                      </span>
                      <span className="font-bold text-pink-400">${item.price}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-purple-700 pt-4">
                <div className="flex justify-between items-center mb-4 text-lg font-bold">
                  <span>Total:</span>
                  <span className="text-pink-400">${cartTotal}</span>
                </div>
                <button className="w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-black font-bold py-3 rounded-xl transition-all">
                  Checkout
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="grid md:grid-cols-3 gap-6">
          {tab === "accounts" &&
            filteredAccounts.map((item) => (
              <div
                key={item.id}
                className="group bg-gradient-to-br from-purple-900/80 to-black border border-pink-500/50 hover:border-pink-400 p-6 rounded-2xl transition-all hover:shadow-2xl hover:shadow-pink-500/20 hover:-translate-y-1"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="text-5xl">{item.image}</div>
                  {item.verified && (
                    <Shield size={20} className="text-green-400" />
                  )}
                </div>

                <h2 className="text-xl font-bold text-pink-300 mb-2">
                  {item.name}
                </h2>

                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={
                          i < Math.floor(item.rating)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-600"
                        }
                      />
                    ))}
                  </div>
                  <span className="text-sm text-purple-300">
                    {item.rating} ({item.reviews})
                  </span>
                </div>

                <p className="text-purple-300 text-sm mb-4 h-10 overflow-hidden">
                  {item.description}
                </p>

                <div className="bg-black/50 rounded-lg p-3 mb-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-purple-300">Skins:</span>
                    <span className="text-pink-300 font-bold">{item.skins}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-purple-300">V-Bucks:</span>
                    <span className="text-pink-300 font-bold">{item.vbucks}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-purple-300">Rarity:</span>
                    <span className="text-pink-300 font-bold uppercase">
                      {item.rarity}
                    </span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex-1 bg-pink-500/20 border border-pink-500/50 text-pink-300 font-bold py-2 px-4 rounded-xl text-center text-2xl">
                    ${item.price}
                  </div>
                  <button
                    onClick={() => addToCart(item, "accounts")}
                    className="flex-1 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-black font-bold py-2 rounded-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2"
                  >
                    <ShoppingCart size={18} />
                    Add
                  </button>
                </div>
              </div>
            ))}

          {tab === "boosting" &&
            sortedBoosting.map((item) => (
              <div
                key={item.id}
                className="group bg-gradient-to-br from-purple-900/80 to-black border border-purple-500/50 hover:border-purple-400 p-6 rounded-2xl transition-all hover:shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-1"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="text-5xl">{item.image}</div>
                  <Zap size={20} className="text-yellow-400" />
                </div>

                <h2 className="text-xl font-bold text-pink-300 mb-2">
                  {item.name}
                </h2>

                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={
                          i < Math.floor(item.rating)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-600"
                        }
                      />
                    ))}
                  </div>
                  <span className="text-sm text-purple-300">
                    {item.rating} ({item.reviews})
                  </span>
                </div>

                <p className="text-purple-300 text-sm mb-4 h-10 overflow-hidden">
                  {item.description}
                </p>

                <div className="bg-black/50 rounded-lg p-3 mb-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-purple-300">Completion Time:</span>
                    <span className="text-purple-300 font-bold">{item.time}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-purple-300">Experience:</span>
                    <span className="text-purple-300 font-bold flex items-center gap-1">
                      <Users size={14} />
                      Pro Players
                    </span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex-1 bg-purple-500/20 border border-purple-500/50 text-purple-300 font-bold py-2 px-4 rounded-xl text-center text-2xl">
                    ${item.price}
                  </div>
                  <button
                    onClick={() => addToCart(item, "boosting")}
                    className="flex-1 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-black font-bold py-2 rounded-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2"
                  >
                    <ShoppingCart size={18} />
                    Add
                  </button>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* FEATURES SECTION */}
      <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border-y border-purple-700 py-12 mt-12">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-3xl font-bold text-center text-pink-400 mb-12">
            Why Choose Kovy's Shop?
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <Shield size={40} className="mx-auto mb-4 text-green-400" />
              <h3 className="font-bold text-lg mb-2">100% Secure</h3>
              <p className="text-purple-300 text-sm">
                Safe transactions with verified accounts
              </p>
            </div>
            <div className="text-center">
              <TrendingUp size={40} className="mx-auto mb-4 text-blue-400" />
              <h3 className="font-bold text-lg mb-2">Fast Delivery</h3>
              <p className="text-purple-300 text-sm">
                Instant account transfer within minutes
              </p>
            </div>
            <div className="text-center">
              <Users size={40} className="mx-auto mb-4 text-purple-400" />
              <h3 className="font-bold text-lg mb-2">Expert Support</h3>
              <p className="text-purple-300 text-sm">
                24/7 professional customer support team
              </p>
            </div>
            <div className="text-center">
              <Star size={40} className="mx-auto mb-4 text-yellow-400" />
              <h3 className="font-bold text-lg mb-2">Top Rated</h3>
              <p className="text-purple-300 text-sm">
                Trusted by thousands of gamers worldwide
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="bg-black border-t border-purple-800 py-8">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-pink-400 font-bold mb-4">About Us</h3>
              <p className="text-purple-300 text-sm">
                Kovy's Fortnite Account Shop provides premium accounts and boosting
                services with 100% satisfaction guarantee.
              </p>
            </div>
            <div>
              <h3 className="text-pink-400 font-bold mb-4">Quick Links</h3>
              <ul className="text-purple-300 text-sm space-y-2">
                <li>
                  <a href="#" className="hover:text-pink-400 transition">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-pink-400 transition">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-pink-400 transition">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-pink-400 font-bold mb-4">Follow Us</h3>
              <p className="text-purple-300 text-sm">
                Connect with us on social media for exclusive deals and updates.
              </p>
            </div>
          </div>
          <div className="border-t border-purple-800 pt-8 text-center text-purple-400">
            <p>© 2026 Kovy's Fortnite Account Shop. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
