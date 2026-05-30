import React, { useState } from 'react';
import { Sparkles, Mail, Send, Compass, Globe, Calendar, Shield } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative mt-24 border-t border-primary/10 bg-navy-dark/40 py-16 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-gold" />
              <span className="font-serif text-xl font-bold tracking-[0.2em] text-white">
                AURELIA
              </span>
            </div>
            <p className="font-sans text-sm leading-relaxed text-gray-400">
              A coastal sanctuary built on legacy, luxury, and automated hospitality. Enjoy pristine waterfront suites and concierge intelligence designed around your relaxation.
            </p>
            <div className="space-y-2 font-sans text-xs text-gray-400">
              <p>700 Golden Sands Boulevard, Palm Peninsula</p>
              <p>valet@aureliaplace.com</p>
              <p>+1 (800) AURELIA-VIP</p>
            </div>
          </div>

          {/* Suites Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-semibold uppercase tracking-widest text-gold">
              Accommodations
            </h4>
            <ul className="space-y-3 font-sans text-sm text-gray-400">
              <li>
                <a href="#penthouse" className="hover:text-white transition-colors duration-300">
                  Royal Penthouse Suite
                </a>
              </li>
              <li>
                <a href="#presidential" className="hover:text-white transition-colors duration-300">
                  Presidential Gold Suite
                </a>
              </li>
              <li>
                <a href="#villa" className="hover:text-white transition-colors duration-300">
                  Luxe Oasis Villa
                </a>
              </li>
              <li>
                <a href="#deluxe" className="hover:text-white transition-colors duration-300">
                  Deluxe Sanctuary Room
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-semibold uppercase tracking-widest text-gold">
              Curated Services
            </h4>
            <ul className="space-y-3 font-sans text-sm text-gray-400">
              <li>
                <span className="hover:text-white cursor-pointer transition-colors duration-300">
                  Aurelia Royal Spa
                </span>
              </li>
              <li>
                <span className="hover:text-white cursor-pointer transition-colors duration-300">
                  L’Étoile Gastronomy
                </span>
              </li>
              <li>
                <span className="hover:text-white cursor-pointer transition-colors duration-300">
                  Helipad & Yacht Valet
                </span>
              </li>
              <li>
                <span className="hover:text-white cursor-pointer transition-colors duration-300">
                  Private Beach Butler
                </span>
              </li>
            </ul>
          </div>

          {/* Newsletter / Circle */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-semibold uppercase tracking-widest text-gold">
              Elite Circle Newsletter
            </h4>
            <p className="font-sans text-sm text-gray-400">
              Subscribe to receive exclusive access to VIP flight shuttle allocations and seasonal booking incentives.
            </p>
            {subscribed ? (
              <div className="rounded-lg border border-gold/30 bg-gold/5 p-4 text-center">
                <p className="font-sans text-xs font-semibold text-gold">
                  Welcome to the Elite Circle. Check your inbox for VIP invitations.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative flex">
                <input
                  type="email"
                  placeholder="Your luxury email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-l-lg border border-white/10 bg-navy-dark/80 px-4 py-2.5 font-sans text-xs text-white placeholder-gray-500 focus:border-gold focus:outline-none"
                  required
                />
                <button
                  type="submit"
                  className="flex items-center justify-center rounded-r-lg bg-gradient-to-r from-gold-dark to-gold px-4 text-navy-dark hover:brightness-110"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 h-[1px] w-full bg-primary/10" />

        {/* Copyright and Socials */}
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row font-sans text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Aurelia Luxe Palace & Resort. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#instagram" className="hover:text-gold transition-colors duration-300">
              <Globe className="h-4 w-4" />
            </a>
            <a href="#twitter" className="hover:text-gold transition-colors duration-300">
              <Compass className="h-4 w-4" />
            </a>
            <a href="#calendar" className="hover:text-gold transition-colors duration-300">
              <Calendar className="h-4 w-4" />
            </a>
            <a href="#shield" className="hover:text-gold transition-colors duration-300">
              <Shield className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
