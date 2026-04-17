/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import {
  ShoppingBag,
  Leaf,
  Recycle,
  Globe,
  ChevronRight,
  Menu,
  X,
  Instagram,
  Facebook,
  Twitter,
  Mail,
  Phone,
  MapPin,
  MessageSquare,
  Award,
  Users,
  CheckCircle2,
  ExternalLink,
  Quote,
  Palette
} from "lucide-react";
import { useState } from "react";

const PRODUCTS = [
  { id: 1, name: "Paper Bags", category: "Eco-Friendly", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/85051753441093748.jpg" },
  { id: 2, name: "Canvas Bags", category: "Reusable", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/34471753441168424.jpg" },
  { id: 3, name: "Non-Woven Bags", category: "Durable", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/49201753441046540.jpg" },
  { id: 4, name: "Promotional Non-Woven Shopping Bags", category: "Marketing", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/29781753441254523.jpg" },
  { id: 5, name: "Plain Non-Woven W Cut Bags", category: "Standard", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/69211753441362148.jpg" },
  { id: 6, name: "BOPP Metalized Laminated Bags", category: "Premium", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/33621753441492390.jpg" },
  { id: 7, name: "Loop Handle Shopping Bags", category: "Retail", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/49471753441604643.jpg" },
  { id: 8, name: "PP Non-Woven Rice Packaging Bags", category: "Industrial", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/60721753441785362.jpg" },
  { id: 9, name: "Stitched Non-Woven Carry Bags", category: "Heavy Duty", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/38801753441925238.jpg" },
  { id: 10, name: "Promotional Non-Woven W Cut Bags", category: "Marketing", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/85801753442043543.jpg" },
  { id: 11, name: "Non-Woven Cake Box Bags", category: "Specialty", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/23901753442243283.jpg" },
  { id: 12, name: "Jute Bags", category: "Natural", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/46771753442379295.jpg" },
  { id: 13, name: "Gift Bags", category: "Occasion", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/49001753442435003.jpg" },
  { id: 14, name: "Wine Bags", category: "Occasion", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/33811753442595447.jpg" },
  { id: 15, name: "Aprons", category: "Apparel", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/58591753442693731.jpg" },
  { id: 16, name: "Suit Covers", category: "Storage", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/25611753442884454.jpg" },
  { id: 17, name: "Makeup Pouches", category: "Travel", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/49731753442988982.jpg" },
  { id: 18, name: "Jute Backpacks", category: "Travel", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/53691753443090235.jpg" },
  { id: 19, name: "Cushion Covers", category: "Home", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/39691753443154563.jpg" },
  { id: 20, name: "Disposable Bedsheets", category: "Hospitality", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/36091753443256753.jpg" },
  { id: 21, name: "Table Covers", category: "Home", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/60191753443357618.jpg" },
  { id: 22, name: "Fruit Covers", category: "Agriculture", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/53271753443486100.jpg" },
  { id: 23, name: "Wider Width UV-Protected Crop Covers", category: "Agriculture", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/35211753443651858.jpg" },
  { id: 24, name: "UV-Protected Crop Covers", category: "Agriculture", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/75961753443716247.jpg" },
  { id: 25, name: "Custom Labels", category: "Branding", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/98941753443808181.jpg" },
];

const GALLERY_ITEMS = [
  { id: 1, name: "Screen / Spot Printing", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/75181753444654109.jpg" },
  { id: 2, name: "Poly & Fabric Printing", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/69001753444779570.jpg" },
  { id: 3, name: "Transfer & Digital Printing", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/40351753444861064.jpg" },
  { id: 4, name: "Rotary Printing", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/75821753444964990.jpg" },
  { id: 5, name: "Quality Assurance", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/47701753445079622.jpg" },
  { id: 6, name: "Production Line", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/23861753445146154.jpg" },
  { id: 7, name: "Finished Products", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/94301753445228447.jpg" },
  { id: 8, name: "Packaging Process", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/20701753445913667.jpg" },
  { id: 9, name: "Warehouse", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/39571753445970570.jpg" },
];

const SPECIALITY_ITEMS = [
  { id: 1, name: "Eco-friendly alternatives to plastic packaging", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/86361753446589661.jpg" },
  { id: 2, name: "Custom branding and promotional support", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/82461753447013039.jpg" },
  { id: 3, name: "A commitment to a cleaner, greener future", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/45561753447170845.jpg" },
  { id: 4, name: "Sustainable and reusable product options", image: "https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/17661756446807411.jpg" },
];

const TESTIMONIALS = [
  { id: 1, name: "Business Owner", feedback: "Good quality eco-friendly bags and very affordable pricing. Highly recommended for bulk orders.", rating: 5 },
  { id: 2, name: "Retail Partner", feedback: "Excellent custom printing support. The branding on our bags looks professional and sharp.", rating: 5 },
  { id: 3, name: "Corporate Client", feedback: "Timely delivery and great communication. The switch to sustainable packaging was seamless with Gir Eco.", rating: 5 },
];

const LEADERSHIP = [
  {
    role: "Founder & CEO",
    name: "Chetan Gaadhe",
    message: "Our company promotes eco-friendly alternatives and sustainable branding solutions. We focus on quality, sustainability, and customer satisfaction to build a greener future through ethical and stylish products.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=400"
  },
  {
    role: "Managing Director",
    name: "J. Ahir",
    message: "Our philosophy is to give the customer true value through branding and promotion. We focus on continuous improvement, strong corporate identity, innovation, and ethical practices to build long-term trust.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400&h=400"
  },
  {
    role: "Chief Operating Officer",
    name: "Yash Gaadhe",
    message: "We focus on environmental conservation and a pollution-free future through innovative eco-friendly production. We also highlight women empowerment and global sustainability impact.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400&h=400"
  }
];

const INDUSTRIES = [
  "Retail & Fashion", "Hospitality & Food", "Agriculture", "Industrial", "E-commerce", "Events & Gifting"
];

const STATS = [
  { label: "Plastic Bags Saved", value: "5M+", icon: <Recycle className="w-6 h-6" /> },
  { label: "Happy Clients", value: "500+", icon: <Users className="w-6 h-6" /> },
  { label: "Countries Served", value: "12+", icon: <Globe className="w-6 h-6" /> },
  { label: "Women Empowered", value: "200+", icon: <CheckCircle2 className="w-6 h-6" /> },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [view, setView] = useState<'home' | 'products'>('home');

  const handleViewProducts = () => {
    setView('products');
    window.scrollTo(0, 0);
  };

  const handleGoHome = () => {
    setView('home');
    window.scrollTo(0, 0);
  };

  const displayedProducts = view === 'products' ? PRODUCTS : PRODUCTS.slice(0, 8);

  return (
    <div className="min-h-screen flex flex-col selection:bg-brand-200 selection:text-brand-900">
      {/* Top Banner Offer */}
      <div className="bg-brand-950 text-white py-2 text-center text-[10px] font-bold uppercase tracking-[0.2em] relative z-[70]">
        Eco-Bulk Discount: Save 15% on orders over 5000 units <a href="#contact" className="underline ml-2 hover:text-brand-400">Claim Now</a>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/+919998973909"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-[60] w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all group"
      >
        <MessageSquare className="w-8 h-8" />
        <span className="absolute right-full mr-4 bg-white text-brand-900 px-4 py-2 rounded-xl text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Order on WhatsApp
        </span>
      </a>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/40 backdrop-blur-2xl border-b border-white/20 shadow-sm shadow-brand-100/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <button onClick={handleGoHome} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white">
                <Leaf className="w-6 h-6" />
              </div>
              <span className="text-2xl font-serif font-bold tracking-tight text-brand-900 uppercase">Gir Eco Enterprise</span>
            </button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#about" className="text-sm font-medium text-brand-700 hover:text-brand-900 transition-colors">About Us</a>
              {view === 'home' ? (
                <a href="#products" className="text-sm font-medium text-brand-700 hover:text-brand-900 transition-colors">Products</a>
              ) : (
                <button onClick={handleGoHome} className="text-sm font-medium text-brand-700 hover:text-brand-900 transition-colors">Products</button>
              )}
              {view === 'home' ? (
                <>
                  <a href="#speciality" className="text-sm font-medium text-brand-700 hover:text-brand-900 transition-colors">Speciality</a>
                  <a href="#gallery" className="text-sm font-medium text-brand-700 hover:text-brand-900 transition-colors">Gallery</a>
                </>
              ) : (
                <button onClick={handleGoHome} className="text-sm font-medium text-brand-700 hover:text-brand-900 transition-colors">Home</button>
              )}
              <a href="#contact" className="px-5 py-2.5 bg-brand-600 text-white rounded-full text-sm font-semibold hover:bg-brand-700 transition-all shadow-sm shadow-brand-200">
                Get a Quote
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-brand-700 hover:bg-brand-100 rounded-lg transition-colors"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white/60 backdrop-blur-2xl border-b border-white/10 px-4 py-6 flex flex-col gap-4"
          >
            <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-brand-700">About Us</a>
            {view === 'home' ? (
              <a href="#products" onClick={() => setIsMenuOpen(false)} className="text-left text-lg font-medium text-brand-700">Products</a>
            ) : (
              <button onClick={() => { handleGoHome(); setIsMenuOpen(false); }} className="text-left text-lg font-medium text-brand-700">Products</button>
            )}
            {view === 'home' ? (
              <>
                <a href="#speciality" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-brand-700">Speciality</a>
                <a href="#gallery" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-brand-700">Gallery</a>
              </>
            ) : (
              <button onClick={() => { handleGoHome(); setIsMenuOpen(false); }} className="text-left text-lg font-medium text-brand-700">Home</button>
            )}
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="w-full py-3 bg-brand-600 text-white rounded-xl text-center font-semibold">
              Get a Quote
            </a>
          </motion.div>
        )}
      </nav>

      <main className="flex-grow">
        {view === 'home' ? (
          <>
            {/* Hero Section */}
            <section className="relative py-20 lg:py-32 overflow-hidden">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="max-w-3xl">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-xs font-bold uppercase tracking-wider mb-6">
                      <Recycle className="w-3 h-3" /> Sustainable Packaging Solutions
                    </span>
                    <h1 className="text-5xl lg:text-7xl font-serif font-bold text-brand-950 leading-[1.1] mb-8">
                      Sustainable <span className="text-brand-600 italic">Bags</span> for a Greener Tomorrow.
                    </h1>
                    <p className="text-lg text-brand-800/80 leading-relaxed mb-10 max-w-xl">
                      Gir Eco Enterprise is a leading manufacturer of eco-friendly bags based in Junagadh, India. We specialize in jute, cotton, canvas, and non-woven fabric solutions.
                    </p>
                    <div className="flex flex-wrap gap-4">
                      <a href="#products" className="px-8 py-4 bg-brand-600 text-white rounded-full font-bold hover:bg-brand-700 transition-all shadow-lg shadow-brand-200 flex items-center gap-2">
                        Explore Catalog <ChevronRight className="w-5 h-5" />
                      </a>
                      <a
                        href="https://wa.me/+919998973909?text=Hi, I am reaching out from your website."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-8 py-4 bg-white text-brand-900 border border-brand-200 rounded-full font-bold hover:bg-brand-50 transition-all flex items-center gap-2"
                      >
                        <MessageSquare className="w-5 h-5 text-brand-600" /> WhatsApp Chat
                      </a>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-1/2 right-0 -translate-y-1/2 w-1/2 h-full hidden lg:block">
                <div className="relative w-full h-full">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-200 rounded-full blur-[120px] opacity-50"
                  />
                  <motion.img
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    src="https://bytebiz.fra1.cdn.digitaloceanspaces.com/byte-qr/5608/mini-web/45561753447170845.jpg"
                    alt="Eco Friendly Bags"
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] object-cover rounded-[40px] shadow-2xl rotate-3"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </section>

            {/* Stats / Impact Section */}
            <section className="py-16 bg-brand-900 overflow-hidden relative">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                  {STATS.map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="text-center"
                    >
                      <div className="w-12 h-12 bg-brand-800 rounded-2xl flex items-center justify-center text-brand-300 mx-auto mb-4 border border-brand-700">
                        {stat.icon}
                      </div>
                      <p className="text-4xl font-serif font-bold text-white mb-1">{stat.value}</p>
                      <p className="text-sm font-bold text-brand-400 uppercase tracking-widest">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* About Section */}
            <section id="about" className="py-24 bg-white overflow-hidden">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >
                    <span className="text-brand-600 font-bold uppercase tracking-widest text-sm mb-4 block">About Gir Eco Enterprise</span>
                    <h2 className="text-4xl lg:text-5xl font-serif font-bold text-brand-950 mb-8">Nature-Inspired Sustainable Production</h2>
                    <p className="text-brand-800/70 text-lg lg:text-xl leading-relaxed mb-12">
                      Based in Junagadh, India, Gir Eco Enterprise is a manufacturer dedicated to eco-friendly bags. Our production is inspired by nature, utilizing sustainable materials like jute, cotton, canvas, and non-woven fabric.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-3xl mx-auto">
                      {[
                        "Recyclable and environmentally responsible products",
                        "Modern design with practical usability",
                        "Reducing environmental impact through ethical practices",
                        "Commitment to women empowerment and global impact"
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-3 bg-brand-50 p-4 rounded-2xl border border-brand-100">
                          <CheckCircle2 className="w-5 h-5 text-brand-600 shrink-0" />
                          <span className="font-medium text-brand-900 text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* Speciality Section */}
            <section id="speciality" className="py-24 bg-brand-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h2 className="text-4xl lg:text-5xl font-serif font-bold text-brand-950 mb-4">Our Speciality</h2>
                  <p className="text-brand-800/70 max-w-2xl mx-auto">What sets us apart in the eco-friendly packaging industry.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {SPECIALITY_ITEMS.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="group relative h-80 rounded-[2.5rem] overflow-hidden shadow-xl border-4 border-white shadow-brand-200/20 hover:shadow-2xl hover:shadow-brand-300/40 transition-all duration-500"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-950/80 via-brand-950/20 to-transparent flex items-end p-6">
                        <p className="text-white font-bold text-lg leading-tight">{item.name}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Products Preview */}
            <section id="products" className="py-24 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h2 className="text-4xl lg:text-5xl font-serif font-bold text-brand-950 mb-4">Featured Products</h2>
                  <p className="text-brand-800/70 max-w-2xl mx-auto">Discover our extensive collection of sustainable packaging solutions tailored for every industry.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                  {displayedProducts.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="group bg-white rounded-[2rem] overflow-hidden border border-brand-100 hover:border-brand-300 hover:shadow-[0_20px_50px_rgba(20,49,14,0.12)] transition-all duration-500"
                    >
                      <div className="aspect-square overflow-hidden relative">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-brand-900/0 group-hover:bg-brand-900/10 transition-colors duration-500" />
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 bg-white/95 backdrop-blur-sm rounded-full text-[10px] font-bold uppercase tracking-widest text-brand-700 shadow-sm border border-brand-100">
                            {product.category}
                          </span>
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                          <a
                            href={`https://wa.me/+919998973909?text=Hi, I want to order: ${product.name}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
                          >
                            <MessageSquare className="w-6 h-6" />
                          </a>
                        </div>
                      </div>
                      <div className="p-7">
                        <h3 className="text-xl font-bold text-brand-950 mb-4 group-hover:text-brand-600 transition-colors">
                          {product.name}
                        </h3>
                        <div className="flex items-center gap-3">
                          <a
                            href="#contact"
                            className="flex-grow py-3 px-4 bg-brand-600 text-white text-center rounded-xl text-sm font-bold hover:bg-brand-700 transition-all shadow-lg shadow-brand-100/50"
                          >
                            Order Now
                          </a>
                          <a
                            href={`https://wa.me/+919998973909?text=Inquiry for ${product.name}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-11 h-11 bg-brand-50 text-brand-600 border border-brand-200 rounded-xl flex items-center justify-center hover:bg-brand-100 transition-all"
                            title="WhatsApp Query"
                          >
                            <MessageSquare className="w-5 h-5" />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-16 text-center">
                  <button
                    onClick={handleViewProducts}
                    className="px-8 py-4 bg-brand-600 text-white rounded-full font-bold hover:bg-brand-700 transition-all shadow-lg shadow-brand-200"
                  >
                    View All Products
                  </button>
                </div>
              </div>
            </section>

            {/* Custom Branding B2B Feature */}
            <section className="py-24 bg-brand-950 text-white overflow-hidden">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <div className="relative">
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        {
                          title: "Custom Sizing",
                          desc: "Every product is unique, and so should its packaging. We provide precision-cut dimensions tailored to your specific item measurements, ensuring a snug fit and professional presentation for any scale.",
                          icon: <ShoppingBag className="w-8 h-8" />,
                        },
                        {
                          title: "Pantone Matching",
                          desc: "Maintain absolute brand integrity across your entire packaging range. We meticulously match your corporate colors to global Pantone standards, ensuring consistent visual identity from first look to final delivery.",
                          icon: <Palette className="w-8 h-8" />,
                        },
                        {
                          title: "Logo Printing",
                          desc: "Elevate your brand presence with premium printing techniques. Our facility supports high-definition screen printing, meticulous spot colors, and vibrant digital transfers that withstand regular use and wear.",
                          icon: <Recycle className="w-8 h-8" />,
                        },
                        {
                          title: "Bulk Export",
                          desc: "Global logistics made simple. We specialize in preparing large-scale orders for international shipment, complete with export-grade packaging and documentation for seamless clearance in markets worldwide.",
                          icon: <Globe className="w-8 h-8" />,
                        }
                      ].map((item, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 }}
                          className="group relative p-8 rounded-3xl border border-brand-800/50 bg-brand-900/20 hover:bg-brand-800/30 transition-all duration-500 flex flex-col min-h-[240px]"
                        >
                          <div className="mb-6 p-4 bg-brand-600/10 rounded-2xl w-fit text-brand-400 group-hover:scale-110 group-hover:bg-brand-600/20 transition-all duration-500">
                            {item.icon}
                          </div>
                          <h4 className="font-bold text-xl uppercase tracking-tight mb-3 text-brand-50 transition-colors">{item.title}</h4>
                          <p className="text-sm text-brand-100/70 leading-relaxed group-hover:text-brand-50 transition-colors">
                            {item.desc}
                          </p>
                          <div className="mt-6 w-8 h-1 bg-brand-500 rounded-full group-hover:w-full transition-all duration-700" />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                  >
                    <span className="text-brand-500 font-bold uppercase tracking-widest text-sm mb-4 block">B2B Branding Solutions</span>
                    <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-8">Your Brand on the Best Eco-Fabrics</h2>
                    <p className="text-brand-200/70 text-lg leading-relaxed mb-8">
                      We help retailers, hotels, and brands switch to sustainable packaging without compromising on style. From high-quality screen printing to custom dimensions, we tailor every bag to your corporate identity.
                    </p>
                    <div className="space-y-4 mb-10">
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-brand-800 flex items-center justify-center text-[10px] font-bold text-brand-300">01</div>
                        <p className="font-medium">Free Design Mockups for Bulk Inquiries</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-brand-800 flex items-center justify-center text-[10px] font-bold text-brand-300">02</div>
                        <p className="font-medium">Door-step Delivery Across 12+ Countries</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-brand-800 flex items-center justify-center text-[10px] font-bold text-brand-300">03</div>
                        <p className="font-medium">Certified Organic Materials (Jute, Cotton)</p>
                      </div>
                    </div>
                    <a
                      href="https://wa.me/+919998973909?text=I am looking for custom branding on bulk orders."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 px-8 py-4 bg-white text-brand-950 rounded-full font-bold hover:bg-brand-100 transition-all shadow-xl"
                    >
                      <MessageSquare className="w-5 h-5 text-brand-600" /> Start Custom Project
                    </a>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* Gallery Section */}
            <section id="gallery" className="py-24 bg-brand-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h2 className="text-4xl lg:text-5xl font-serif font-bold text-brand-950 mb-4">Our Gallery</h2>
                  <p className="text-brand-800/70 max-w-2xl mx-auto">A glimpse into our production processes and printing capabilities.</p>
                </div>
                <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
                  {GALLERY_ITEMS.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="break-inside-avoid bg-white rounded-[2rem] overflow-hidden border border-brand-100 shadow-sm hover:shadow-xl hover:shadow-brand-200/30 transition-all duration-500 group"
                    >
                      <div className="overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full object-cover group-hover:scale-105 transition-transform duration-700"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      {item.name && (
                        <div className="p-4">
                          <p className="text-sm font-bold text-brand-900">{item.name}</p>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Leadership Section */}
            <section className="py-24 bg-white border-b border-brand-100">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-serif font-bold text-brand-950 mb-4">Our Leadership</h2>
                  <p className="text-brand-800/70 max-w-2xl mx-auto">Guided by a vision for a cleaner, greener future and ethical business practices.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                  {LEADERSHIP.map((leader, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-brand-50 p-8 rounded-[32px] border border-brand-100 shadow-sm hover:shadow-md transition-all"
                    >
                      <div className="flex flex-col items-center text-center">
                        <img
                          src={leader.image}
                          alt={leader.name}
                          className="w-24 h-24 rounded-2xl object-cover mb-6 shadow-lg"
                          referrerPolicy="no-referrer"
                        />
                        <span className="text-brand-600 font-bold uppercase tracking-widest text-xs mb-2">{leader.role}</span>
                        <h3 className="text-xl font-bold text-brand-950 mb-4">{leader.name}</h3>
                        <div className="relative">
                          <Quote className="w-8 h-8 text-brand-100 absolute -top-4 -left-4 -z-0" />
                          <p className="text-brand-800/70 text-sm leading-relaxed italic relative z-10">
                            "{leader.message}"
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Industries Trusted By */}
                <div className="border-t border-brand-100 pt-16">
                  <p className="text-center text-xs font-bold text-brand-400 uppercase tracking-[0.3em] mb-12">Trusted by industries worldwide</p>
                  <div className="flex flex-wrap justify-center gap-x-12 gap-y-8 opacity-60">
                    {INDUSTRIES.map((ind, i) => (
                      <div key={i} className="text-xl font-serif font-bold text-brand-950 italic whitespace-nowrap">{ind}</div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-24 bg-brand-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-serif font-bold text-brand-950 mb-4">Customer Feedback</h2>
                  <p className="text-brand-800/70 max-w-2xl mx-auto">Hear from our clients about their experience with our eco-friendly products and services.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {TESTIMONIALS.map((t, i) => (
                    <motion.div
                      key={t.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-white p-8 rounded-3xl border border-brand-100 shadow-sm"
                    >
                      <div className="flex gap-1 mb-4">
                        {[...Array(t.rating)].map((_, star) => (
                          <Award key={star} className="w-4 h-4 text-brand-600 fill-brand-600" />
                        ))}
                      </div>
                      <p className="text-brand-900 font-medium mb-6 leading-relaxed">"{t.feedback}"</p>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-brand-200 rounded-full flex items-center justify-center text-brand-700 font-bold">
                          {t.name[0]}
                        </div>
                        <span className="font-bold text-brand-950">{t.name}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          </>
        ) : (
          <section className="py-24 bg-white min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
                <div>
                  <button
                    onClick={handleGoHome}
                    className="text-brand-600 font-bold flex items-center gap-2 mb-4 hover:gap-3 transition-all"
                  >
                    <ChevronRight className="w-5 h-5 rotate-180" /> Back to Home
                  </button>
                  <h2 className="text-4xl lg:text-6xl font-serif font-bold text-brand-950">Full Product Catalog</h2>
                </div>
                <p className="text-brand-800/70 max-w-md">
                  Explore our complete range of sustainable packaging solutions, from retail bags to industrial covers.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {PRODUCTS.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.03 }}
                    className="group bg-white rounded-[2rem] overflow-hidden border border-brand-100 hover:border-brand-300 hover:shadow-[0_20px_50px_rgba(20,49,14,0.12)] transition-all duration-500"
                  >
                    <div className="aspect-square overflow-hidden relative">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-brand-900/0 group-hover:bg-brand-900/10 transition-colors duration-500" />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-white/95 backdrop-blur-sm rounded-full text-[10px] font-bold uppercase tracking-widest text-brand-700 shadow-sm border border-brand-100">
                          {product.category}
                        </span>
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                        <a
                          href={`https://wa.me/+919998973909?text=Order request for ${product.name}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
                        >
                          <MessageSquare className="w-6 h-6" />
                        </a>
                      </div>
                    </div>
                    <div className="p-7">
                      <h3 className="text-xl font-bold text-brand-950 mb-4 group-hover:text-brand-600 transition-colors">
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-3">
                        <a
                          href="#contact"
                          onClick={handleGoHome}
                          className="flex-grow py-3 px-4 bg-brand-600 text-white text-center rounded-xl text-sm font-bold hover:bg-brand-700 transition-all shadow-lg shadow-brand-100/50"
                        >
                          Order Now
                        </a>
                        <a
                          href={`https://wa.me/+919998973909?text=I'm interested in: ${product.name}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-11 h-11 bg-brand-50 text-brand-600 border border-brand-200 rounded-xl flex items-center justify-center hover:bg-brand-100 transition-all"
                          title="WhatsApp Query"
                        >
                          <MessageSquare className="w-5 h-5" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section id="contact" className="py-24 bg-brand-900 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-800/30 -skew-x-12 translate-x-1/4" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-6">Ready to make the switch to sustainable?</h2>
                <p className="text-brand-100/80 text-lg mb-10">
                  Contact our team today for a custom quote or to discuss your specific packaging requirements. Let's build a greener future together.
                </p>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-brand-800 rounded-xl flex items-center justify-center">
                      <Phone className="w-6 h-6 text-brand-300" />
                    </div>
                    <div>
                      <p className="text-sm text-brand-300 uppercase font-bold tracking-wider">Call Us</p>
                      <p className="text-xl font-medium">+91 9998973909</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-brand-800 rounded-xl flex items-center justify-center">
                      <MessageSquare className="w-6 h-6 text-brand-300" />
                    </div>
                    <div>
                      <p className="text-sm text-brand-300 uppercase font-bold tracking-wider">WhatsApp</p>
                      <a href="https://wa.me/+919998973909" target="_blank" rel="noopener noreferrer" className="text-xl font-medium hover:text-brand-300 transition-colors flex items-center gap-2">
                        Chat with us <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-brand-800 rounded-xl flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-brand-300" />
                    </div>
                    <div>
                      <p className="text-sm text-brand-300 uppercase font-bold tracking-wider">Location</p>
                      <a href="https://maps.app.goo.gl/etBuG2x3Da1cLYAfA" target="_blank" rel="noopener noreferrer" className="text-xl font-medium hover:text-brand-300 transition-colors flex items-center gap-2">
                        Junagadh, India <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-[32px] p-8 lg:p-10 text-brand-950 shadow-2xl">
                <h3 className="text-2xl font-bold mb-8">Request a Quote</h3>
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-brand-800">Full Name</label>
                      <input type="text" className="w-full px-4 py-3 bg-brand-50 border border-brand-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-brand-800">Phone Number</label>
                      <input type="tel" className="w-full px-4 py-3 bg-brand-50 border border-brand-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all" placeholder="+91 00000 00000" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-brand-800">Email Address</label>
                      <input type="email" className="w-full px-4 py-3 bg-brand-50 border border-brand-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all" placeholder="john@company.com" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-brand-800">Subject</label>
                      <input type="text" className="w-full px-4 py-3 bg-brand-50 border border-brand-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all" placeholder="Bulk Order Inquiry" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-brand-800">Message</label>
                    <textarea className="w-full px-4 py-3 bg-brand-50 border border-brand-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all h-32" placeholder="Tell us about your requirements..."></textarea>
                  </div>
                  <button className="w-full py-4 bg-brand-600 text-white rounded-xl font-bold hover:bg-brand-700 transition-all shadow-lg shadow-brand-200">
                    Send Inquiry
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-brand-50 border-t border-brand-200 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white">
                  <Leaf className="w-5 h-5" />
                </div>
                <span className="text-xl font-serif font-bold tracking-tight text-brand-900">Gir Eco Enterprise</span>
              </div>
              <p className="text-brand-800/70 leading-relaxed">
                Manufacturer of eco-friendly bags based in Junagadh, India. Focused on sustainable production and branding solutions.
              </p>
              <div className="pt-2">
                <p className="text-xs font-bold text-brand-400 uppercase tracking-widest mb-2">GST Registration</p>
                <p className="text-sm font-mono text-brand-700">24ABDFG2853M1Z9</p>
              </div>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white border border-brand-200 rounded-full flex items-center justify-center text-brand-700 hover:bg-brand-600 hover:text-white hover:border-brand-600 transition-all">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white border border-brand-200 rounded-full flex items-center justify-center text-brand-700 hover:bg-brand-600 hover:text-white hover:border-brand-600 transition-all">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="https://wa.me/+919998973909" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white border border-brand-200 rounded-full flex items-center justify-center text-brand-700 hover:bg-brand-600 hover:text-white hover:border-brand-600 transition-all">
                  <MessageSquare className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-brand-950 mb-6 uppercase text-xs tracking-widest">Quick Links</h4>
              <ul className="space-y-4 text-sm font-medium text-brand-700">
                <li><a href="#" className="hover:text-brand-900 transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-brand-900 transition-colors">About Us</a></li>
                <li><a href="#products" className="hover:text-brand-900 transition-colors">Products</a></li>
                <li><a href="#speciality" className="hover:text-brand-900 transition-colors">Speciality</a></li>
                <li><a href="#gallery" className="hover:text-brand-900 transition-colors">Gallery</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-brand-950 mb-6 uppercase text-xs tracking-widest">Materials</h4>
              <ul className="space-y-4 text-sm font-medium text-brand-700">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-brand-600" /> Jute</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-brand-600" /> Cotton</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-brand-600" /> Canvas</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-brand-600" /> Non-Woven Fabric</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-brand-950 mb-6 uppercase text-xs tracking-widest">Our Office</h4>
              <ul className="space-y-4 text-sm font-medium text-brand-700">
                <li className="flex gap-3">
                  <MapPin className="w-5 h-5 text-brand-600 shrink-0" />
                  <a href="https://maps.app.goo.gl/etBuG2x3Da1cLYAfA" target="_blank" rel="noopener noreferrer" className="hover:text-brand-900 transition-colors">
                    Junagadh, Gujarat,<br />India
                  </a>
                </li>
                <li className="flex gap-3">
                  <Phone className="w-5 h-5 text-brand-600 shrink-0" />
                  <span>+91 99989 73909</span>
                </li>
                <li className="flex gap-3">
                  <Globe className="w-5 h-5 text-brand-600 shrink-0" />
                  <a href="https://gireco.in" target="_blank" rel="noopener noreferrer" className="hover:text-brand-900 transition-colors">gireco.in</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-10 border-t border-brand-200 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-sm text-brand-800/60">
              © 2024 Gir Eco Enterprise. All rights reserved.
            </p>
            <div className="flex gap-8 text-sm font-medium text-brand-800/60">
              <a href="#" className="hover:text-brand-900 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-brand-900 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
