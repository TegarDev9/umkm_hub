import React, { useState } from 'react';
import { Globe, Languages, Sparkles, Check, X } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useTranslation } from 'react-i18next';

interface LanguageSwitcherProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ isOpen = false, onClose }) => {
  const { currentLanguage, changeLanguage, languages } = useLanguage();
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(isOpen);
  const [searchQuery, setSearchQuery] = useState('');

  const regions = [...new Set(languages.map(lang => lang.region))];

  const filteredLanguages = languages.filter(lang => 
    lang.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lang.nativeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lang.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleLanguageSelect = (languageCode: string) => {
    changeLanguage(languageCode);
    if (onClose) onClose();
    setIsModalOpen(false);
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => {
    setIsModalOpen(false);
    if (onClose) onClose();
  };

  if (!isModalOpen && !isOpen) {
    return (
      <button
        onClick={openModal}
        className="flex items-center space-x-2 px-3 py-2 bg-white/10 hover:bg-white/20 rounded-xl transition-colors backdrop-blur-sm text-white"
      >
        <Globe size={18} />
        <span className="text-lg">{currentLanguage.flag}</span>
        <span className="hidden sm:inline font-medium">{currentLanguage.name}</span>
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-700 p-6 text-white relative overflow-hidden">
          <div className="flex items-center justify-between relative z-10">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Languages size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Choose Your Language</h2>
                <p className="opacity-90">Select your preferred language for the best experience</p>
              </div>
            </div>
            <button
              onClick={closeModal}
              className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center transition-colors backdrop-blur-sm"
            >
              <X size={20} />
            </button>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full"></div>
          <div className="absolute -bottom-5 -left-5 w-24 h-24 bg-white/5 rounded-full"></div>
          <Sparkles className="absolute top-6 right-20 w-6 h-6 text-white/60" />
        </div>

        {/* Current Language Display */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-3xl shadow-lg">
              {currentLanguage.flag}
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">
                Current: {currentLanguage.name}
              </h3>
              <p className="text-gray-600">{currentLanguage.nativeName}</p>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
                  {currentLanguage.region}
                </span>
                {currentLanguage.rtl && (
                  <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full font-medium">
                    RTL
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="p-6 border-b border-gray-200">
          <div className="relative">
            <input
              type="text"
              placeholder="Search languages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full p-3 pl-10 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <Languages className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
          </div>
        </div>

        {/* Language Grid by Regions */}
        <div className="p-6 overflow-y-auto max-h-96">
          {regions.map(region => {
            const regionLanguages = filteredLanguages.filter(lang => lang.region === region);
            if (regionLanguages.length === 0) return null;

            return (
              <div key={region} className="mb-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <span>{region}</span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                    {regionLanguages.length}
                  </span>
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {regionLanguages.map(language => (
                    <button
                      key={language.code}
                      onClick={() => handleLanguageSelect(language.code)}
                      className={`p-4 rounded-xl border-2 transition-all text-left hover:shadow-md ${
                        currentLanguage.code === language.code
                          ? 'border-blue-500 bg-blue-50 shadow-lg'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-2xl">{language.flag}</span>
                        {currentLanguage.code === language.code && (
                          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                            <Check size={14} className="text-white" />
                          </div>
                        )}
                      </div>
                      
                      <h3 className="font-semibold text-gray-900 mb-1">
                        {language.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">
                        {language.nativeName}
                      </p>
                      
                      <div className="flex items-center space-x-2">
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                          {language.code.toUpperCase()}
                        </span>
                        {language.rtl && (
                          <span className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded-full">
                            RTL
                          </span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-600">
                🌍 <strong>20 languages supported</strong> with AI-powered translations
              </p>
            </div>
            <button
              onClick={closeModal}
              className="px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-xl font-medium transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};