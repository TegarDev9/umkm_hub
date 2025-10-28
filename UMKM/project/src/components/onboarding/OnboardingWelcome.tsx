import React, { useState } from 'react';
import { ChevronRight, Sparkles, Store, TrendingUp, Shield, Zap, Users, BarChart3 } from 'lucide-react';

interface OnboardingWelcomeProps {
  onNext: () => void;
}

export const OnboardingWelcome: React.FC<OnboardingWelcomeProps> = ({ onNext }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      icon: Store,
      title: "Selamat Datang di UMKM Hub",
      subtitle: "Platform All-in-One untuk Bisnis Modern Anda",
      description: "Kelola bisnis, tingkatkan penjualan, dan berkembang dengan teknologi terdepan",
      gradient: "from-blue-600 to-purple-700",
      features: ["Point of Sale", "Inventory Management", "Marketing Automation"]
    },
    {
      icon: TrendingUp,
      title: "Marketing Otomatis",
      subtitle: "AI-Powered Social Media Management",
      description: "Record voice, auto-generate content, dan publikasi ke TikTok, Instagram, YouTube",
      gradient: "from-pink-600 to-red-700",
      features: ["Voice to Content", "Auto Scheduling", "Multi-Platform"]
    },
    {
      icon: Zap,
      title: "Pembayaran Digital",
      subtitle: "Xendit Integration dengan 15+ Payment Methods",
      description: "Terima pembayaran digital dengan mudah dan otomatis sync ke n8n workflow",
      gradient: "from-green-600 to-teal-700",
      features: ["QR Payment", "Bank Transfer", "E-Wallet", "Credit Card"]
    },
    {
      icon: BarChart3,
      title: "Business Intelligence",
      subtitle: "Analytics & Reports yang Actionable",
      description: "Dashboard real-time, forecasting, dan insights untuk keputusan bisnis",
      gradient: "from-orange-600 to-yellow-600",
      features: ["Real-time Analytics", "Sales Forecasting", "Customer Insights"]
    }
  ];

  const currentSlideData = slides[currentSlide];
  const Icon = currentSlideData.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="max-w-4xl mx-auto">
        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Header with gradient */}
          <div className={`bg-gradient-to-r ${currentSlideData.gradient} p-8 text-white relative overflow-hidden`}>
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative z-10 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6 backdrop-blur-sm">
                <Icon size={40} className="text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                {currentSlideData.title}
              </h1>
              <p className="text-xl md:text-2xl font-light mb-2 opacity-90">
                {currentSlideData.subtitle}
              </p>
              <p className="text-lg opacity-80 max-w-2xl mx-auto">
                {currentSlideData.description}
              </p>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/10 rounded-full"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/5 rounded-full"></div>
            <Sparkles className="absolute top-8 right-8 w-8 h-8 text-white/60" />
          </div>

          {/* Content */}
          <div className="p-8 md:p-12">
            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {currentSlideData.features.map((feature, index) => (
                <div key={index} className="text-center p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border border-gray-200 hover:shadow-lg transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <ChevronRight size={24} className="text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-lg">{feature}</h3>
                </div>
              ))}
            </div>

            {/* Slide indicators */}
            <div className="flex justify-center space-x-2 mb-8">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide 
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 scale-125' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              {currentSlide < slides.length - 1 ? (
                <button
                  onClick={() => setCurrentSlide(prev => prev + 1)}
                  className="bg-gradient-to-r from-blue-600 to-purple-700 hover:from-blue-700 hover:to-purple-800 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center group"
                >
                  Lanjutkan
                  <ChevronRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              ) : (
                <button
                  onClick={onNext}
                  className="bg-gradient-to-r from-green-600 to-teal-700 hover:from-green-700 hover:to-teal-800 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center group"
                >
                  Mulai Sekarang
                  <Zap size={20} className="ml-2 group-hover:scale-110 transition-transform" />
                </button>
              )}
              
              <button
                onClick={onNext}
                className="text-gray-600 hover:text-gray-800 px-6 py-4 rounded-2xl font-medium transition-colors"
              >
                Lewati Intro
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
            <div className="text-2xl font-bold text-blue-600">10,000+</div>
            <div className="text-sm text-gray-600">UMKM Terdaftar</div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
            <div className="text-2xl font-bold text-green-600">Rp 50M+</div>
            <div className="text-sm text-gray-600">Transaksi Diproses</div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
            <div className="text-2xl font-bold text-purple-600">99.9%</div>
            <div className="text-sm text-gray-600">Uptime</div>
          </div>
        </div>
      </div>
    </div>
  );
};