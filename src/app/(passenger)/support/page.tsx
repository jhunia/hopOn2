'use client';

import React, { useState } from 'react';
import { Search, Mail, Phone, MessageCircle, ChevronDown, Ticket, CreditCard, Bus, Settings } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function SupportPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      question: "How do I cancel or reschedule my ticket?",
      answer: "You can cancel or reschedule your ticket up to 2 hours before departure from the 'My Bookings' section. Cancellation fees may apply depending on the bus operator's policy."
    },
    {
      question: "What happens if I miss my bus?",
      answer: "Unfortunately, tickets expire once the bus departs. We recommend arriving at the station at least 30 minutes before your scheduled departure time."
    },
    {
      question: "How much luggage can I bring?",
      answer: "Passengers are typically allowed one checked bag (up to 20kg) and one small carry-on item. Additional or oversized luggage may incur extra charges at the station."
    },
    {
      question: "Are mobile tickets accepted?",
      answer: "Yes! You do not need to print your ticket. Simply show the digital QR code from the hopOn app or your confirmation email to the driver when boarding."
    },
    {
      question: "How does live tracking work?",
      answer: "Once your journey is active, navigate to the 'Track Bus' page. Enter your trip reference number or select your active booking to see the real-time GPS location of your bus."
    }
  ];

  return (
    <div
      className="min-h-screen pt-24 pb-16 text-white selection:bg-hop-orange selection:text-white"
      style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.90) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.90) 100%), url("/images/luxury-hero.png") center/cover no-repeat' }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-hop-orange/10 border border-hop-orange/20 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] text-hop-orange mb-4 shadow-sm">
            Support
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-4 text-white leading-[1.1]">
            How can we help <span className="text-hop-orange">you?</span>
          </h1>
          <p className="text-white/70 text-base sm:text-lg max-w-xl mx-auto font-medium">
            Search our knowledge base or get in touch with our support team. We're here 24/7 to make sure your journey is smooth.
          </p>
        </div>

        {/* Search */}
        <div className="relative max-w-2xl mx-auto mb-16">
          <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-hop-muted">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            placeholder="Search for articles, questions..."
            className="w-full pl-14 pr-4 py-4 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md text-white placeholder:text-white/40 font-semibold shadow-sm focus:outline-none focus:border-hop-orange/50 focus:ring-2 focus:ring-hop-orange/20 transition-all text-base sm:text-lg"
          />
        </div>

        {/* Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {[
            { icon: <Ticket className="w-6 h-6" />, title: "Bookings", desc: "Tickets, cancellations & reschedules" },
            { icon: <CreditCard className="w-6 h-6" />, title: "Payments", desc: "Refunds, mobile money & cards" },
            { icon: <Bus className="w-6 h-6" />, title: "Journey", desc: "Boarding, luggage & stations" },
            { icon: <Settings className="w-6 h-6" />, title: "Account", desc: "Profile, password & preferences" },
          ].map((cat, i) => (
            <div key={i} className="bg-white/85 backdrop-blur-3xl border border-white/50 rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group text-center flex flex-col items-center">
              <div className="w-14 h-14 bg-hop-orange/10 text-hop-orange rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-hop-orange group-hover:text-white transition-all duration-300 shadow-sm">
                {cat.icon}
              </div>
              <h3 className="font-bold text-hop-ink mb-1.5 text-lg tracking-tight">{cat.title}</h3>
              <p className="text-sm text-hop-muted font-medium">{cat.desc}</p>
            </div>
          ))}
        </div>

        {/* FAQs */}
        <div className="mb-20">
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-8 tracking-tight text-center">Frequently Asked Questions</h2>
          <div className="space-y-3 max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="bg-white/85 backdrop-blur-3xl border border-white/50 rounded-2xl overflow-hidden transition-all duration-200 shadow-xl"
              >
                <button
                  className="w-full px-6 py-5 flex items-center justify-between text-left font-bold text-hop-ink hover:bg-white/95 transition-colors"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span className="text-base sm:text-lg pr-4">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-hop-muted transition-transform duration-300 flex-shrink-0 ${openFaq === index ? 'rotate-180 text-hop-orange' : ''}`} />
                </button>
                <div 
                  className={`px-6 text-hop-muted text-sm sm:text-base leading-relaxed overflow-hidden transition-all duration-300 ${openFaq === index ? 'max-h-48 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="bg-hop-ink text-white rounded-[32px] p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-hop-orange opacity-20 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-hop-orange opacity-10 blur-3xl rounded-full -translate-x-1/2 translate-y-1/2 pointer-events-none" />
          
          <h2 className="text-3xl font-black mb-4 relative z-10 tracking-tight">Still need help?</h2>
          <p className="text-white/80 mb-10 max-w-md mx-auto relative z-10 font-medium text-base sm:text-lg">
            Can't find the answer you're looking for? Our dedicated support team is ready to assist you.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
            <Button variant="primary" size="lg" className="flex items-center justify-center gap-2 shadow-xl shadow-hop-orange/20 h-14 min-w-[180px]">
              <MessageCircle className="w-5 h-5" />
              Live Chat
            </Button>
            <Button variant="outline" size="lg" className="flex items-center justify-center gap-2 border-white/20 text-white hover:bg-white/10 hover:border-white h-14 min-w-[180px]">
              <Mail className="w-5 h-5" />
              Email Us
            </Button>
            <Button variant="outline" size="lg" className="flex items-center justify-center gap-2 border-white/20 text-white hover:bg-white/10 hover:border-white h-14 min-w-[180px]">
              <Phone className="w-5 h-5" />
              Call Support
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
