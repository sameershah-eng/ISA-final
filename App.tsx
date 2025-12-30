
import React, { useState } from 'react';
import Layout from './components/Layout';
import ChatBot from './components/ChatBot';
import Home from './pages/Home';
import Shop from './pages/Shop';
import CustomBuilder from './pages/CustomBuilder';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import Admin from './pages/Admin';
import Craftsmanship from './pages/Craftsmanship';
import { CartItem } from './types';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState('home');
  const [cart, setCart] = useState<CartItem[]>([]);

  const handleAddToCart = (item: CartItem) => {
    setCart(prev => [...prev, item]);
    setActivePage('cart'); 
  };

  const renderPage = () => {
    if (activePage === 'admin') return <Admin />;
    
    // Normal site layout wrapper
    const pageContent = (() => {
      if (activePage.startsWith('product-')) {
        const id = activePage.split('-')[1];
        return <ProductDetail productId={id} onAddToCart={handleAddToCart} onNavigate={setActivePage} />;
      }

      switch (activePage) {
        case 'home': return <Home onNavigate={setActivePage} />;
        case 'shop': return <Shop onNavigate={setActivePage} />;
        case 'custom': return <CustomBuilder onAddToCart={handleAddToCart} />;
        case 'craftsmanship': return <Craftsmanship />;
        case 'checkout': return <Checkout cart={cart} onComplete={() => { setCart([]); setActivePage('home'); }} />;
        case 'b2b': return (
          <div className="max-w-3xl mx-auto px-6 py-20">
            <h1 className="text-5xl font-serif italic mb-8">Wholesale & B2B</h1>
            <p className="text-stone-600 mb-12">ISA provides enterprise-grade tailoring solutions. For bulk orders over 50 pairs, contact our specialist team.</p>
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Company Name" className="w-full border-b py-3 outline-none focus:border-black" />
                <input type="email" placeholder="Work Email" className="w-full border-b py-3 outline-none focus:border-black" />
              </div>
              <select className="w-full border-b py-3 outline-none focus:border-black bg-transparent">
                <option>Project Type</option>
                <option>Corporate Uniforms</option>
                <option>Retail Stockist</option>
                <option>White Labeling</option>
              </select>
              <textarea placeholder="Tell us about your requirements..." className="w-full border-b py-3 outline-none focus:border-black min-h-[150px]"></textarea>
              <button className="bg-black text-white w-full py-4 uppercase tracking-[0.2em] text-xs font-bold">Request Quotation</button>
            </form>
          </div>
        );
        case 'cart': return (
          <div className="max-w-7xl mx-auto px-6 py-20">
            <h1 className="text-5xl font-serif italic mb-12">Your Selection</h1>
            {cart.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-stone-500 italic mb-8">Your cart is as empty as a Sunday morning.</p>
                <button onClick={() => setActivePage('shop')} className="bg-black text-white px-10 py-4 uppercase tracking-[0.2em] text-xs">Explore Collection</button>
              </div>
            ) : (
              <div className="flex flex-col lg:flex-row gap-16">
                <div className="flex-grow space-y-8">
                  {cart.map((item, idx) => (
                    <div key={idx} className="flex gap-6 pb-8 border-b border-stone-100 items-center">
                      <div className="w-24 h-32 bg-stone-100 flex-shrink-0">
                        <img src="https://picsum.photos/seed/cart/200/300" className="w-full h-full object-cover" alt="Item" />
                      </div>
                      <div className="flex-grow">
                        <h4 className="text-sm uppercase tracking-widest font-bold">{item.productId === 'custom-pants' ? 'Custom Tailored Trouser' : 'Standard Pant'}</h4>
                        {item.customData && (
                          <p className="text-xs text-stone-500 mt-1">Bespoke Build: {item.customData.measurements.waist}" x {item.customData.measurements.length}"</p>
                        )}
                        <p className="text-xs mt-2">Quantity: {item.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-serif text-lg">${item.productId === 'custom-pants' ? '295' : '185'}</p>
                        <button onClick={() => setCart(cart.filter((_, i) => i !== idx))} className="text-[10px] uppercase tracking-widest text-red-500 mt-4">Remove</button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="w-full lg:w-96 bg-stone-50 p-8 h-fit">
                  <h3 className="text-lg font-serif mb-6">Summary</h3>
                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between text-sm">
                      <span className="text-stone-500">Subtotal</span>
                      <span>${cart.reduce((acc, item) => acc + (item.productId === 'custom-pants' ? 295 : 185), 0)}</span>
                    </div>
                    <div className="flex justify-between text-sm text-stone-400 italic">
                      <span>Shipping</span>
                      <span>Complimentary</span>
                    </div>
                    <div className="pt-4 border-t flex justify-between font-bold">
                      <span>Total</span>
                      <span className="font-serif text-xl">${cart.reduce((acc, item) => acc + (item.productId === 'custom-pants' ? 295 : 185), 0)}</span>
                    </div>
                  </div>
                  <button onClick={() => setActivePage('checkout')} className="w-full bg-black text-white py-4 uppercase tracking-[0.2em] text-xs font-bold hover:bg-stone-800 transition shadow-lg">
                    Secure Checkout
                  </button>
                </div>
              </div>
            )}
          </div>
        );
        case 'about': return (
          <div className="max-w-4xl mx-auto px-6 py-20 text-center">
            <h1 className="text-6xl font-serif italic mb-12">The ISA Philosophy</h1>
            <div className="space-y-8 text-stone-600 leading-loose text-lg font-light">
              <p>Founded on the principle that a man is only as confident as his foundation, ISA specializes in the most overlooked garment of the male wardrobe: the trouser.</p>
              <p>Tailoring is not just a service; it is an architectural commitment to the human form.</p>
            </div>
            <img src="https://picsum.photos/seed/about/1200/600" className="w-full h-[400px] object-cover mt-16 rounded-sm shadow-2xl" alt="Atelier" />
          </div>
        );
        case 'account': return (
          <div className="max-w-2xl mx-auto px-6 py-20">
            <h1 className="text-4xl font-serif italic mb-8">Sartorial Vault</h1>
            <div className="border border-stone-200 p-10 bg-white shadow-sm">
              <h3 className="text-sm uppercase tracking-widest font-bold mb-6">Secure Sign In</h3>
              <div className="space-y-4">
                <input type="email" placeholder="Email Address" className="w-full border-b py-3 outline-none focus:border-black" />
                <button className="w-full bg-black text-white py-4 uppercase tracking-[0.2em] text-xs font-bold mt-4">Send OTP</button>
              </div>
            </div>
          </div>
        );
        default: return <Home onNavigate={setActivePage} />;
      }
    })();

    return (
      <Layout activePage={activePage} setActivePage={setActivePage} cartCount={cart.length}>
        {pageContent}
        <ChatBot />
      </Layout>
    );
  };

  return renderPage();
};

export default App;
