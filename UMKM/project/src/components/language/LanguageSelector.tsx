import React, { useState } from 'react';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useTranslation } from 'react-i18next';

interface LanguageSelectorProps {
  variant?: 'dropdown' | 'grid' | 'list';
  showNativeNames?: boolean;
  showRegions?: boolean;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  variant = 'dropdown',
  showNativeNames = true,
  showRegions = false
}) => {
  const { currentLanguage, changeLanguage, languages } = useLanguage();
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  // Group languages by region
  const groupedLanguages = languages.reduce((acc, lang) => {
    if (!acc[lang.region]) {
      acc[lang.region] = [];
    }
    acc[lang.region].push(lang);
    return acc;
  }, {} as Record<string, typeof languages>);

  const handleLanguageChange = (languageCode: string) => {
    changeLanguage(languageCode);
    setIsOpen(false);
  };

  if (variant === 'grid') {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {languages.map(language => (
          <button
            key={language.code}
            onClick={() => handleLanguageChange(language.code)}
            className={`p-4 rounded-xl border-2 transition-all text-center hover:shadow-md ${
              currentLanguage.code === language.code
                ? 'border-blue-500 bg-blue-50 shadow-lg'
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            }`}
          >
            <div className="text-2xl mb-2">{language.flag}</div>
            <div className="font-medium text-gray-900 text-sm">{language.name}</div>
            {showNativeNames && (
              <div className="text-xs text-gray-600 mt-1">{language.nativeName}</div>
            )}
            {currentLanguage.code === language.code && (
              <div className="mt-2">
                <Check size={16} className="text-blue-600 mx-auto" />
              </div>
            )}
          </button>
        ))}
      </div>
    );
  }

  if (variant === 'list') {
    return (
      <div className="space-y-2">
        {showRegions ? (
          Object.entries(groupedLanguages).map(([region, regionLanguages]) => (
            <div key={region} className="space-y-2">
              <h3 className="text-sm font-semibold text-gray-700 px-2">{region}</h3>
              {regionLanguages.map(language => (
                <button
                  key={language.code}
                  onClick={() => handleLanguageChange(language.code)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                    currentLanguage.code === language.code
                      ? 'bg-blue-50 text-blue-700 border border-blue-200'
                      : 'hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-xl">{language.flag}</span>
                    <div className="text-left">
                      <div className="font-medium">{language.name}</div>
                      {showNativeNames && (
                        <div className="text-sm text-gray-500">{language.nativeName}</div>
                      )}
                    </div>
                  </div>
                  {currentLanguage.code === language.code && (
                    <Check size={18} className="text-blue-600" />
                  )}
                </button>
              ))}
            </div>
          ))
        ) : (
          languages.map(language => (
            <button
              key={language.code}
              onClick={() => handleLanguageChange(language.code)}
              className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                currentLanguage.code === language.code
                  ? 'bg-blue-50 text-blue-700 border border-blue-200'
                  : 'hover:bg-gray-50 text-gray-700'
              }`}
            >
              <div className="flex items-center space-x-3">
                <span className="text-xl">{language.flag}</span>
                <div className="text-left">
                  <div className="font-medium">{language.name}</div>
                  {showNativeNames && (
                    <div className="text-sm text-gray-500">{language.nativeName}</div>
                  )}
                </div>
              </div>
              {currentLanguage.code === language.code && (
                <Check size={18} className="text-blue-600" />
              )}
            </button>
          ))
        )}
      </div>
    );
  }

  // Default dropdown variant
  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors shadow-sm"
      >
        <Globe size={18} className="text-gray-600" />
        <span className="text-xl">{currentLanguage.flag}</span>
        <span className="font-medium text-gray-900">{currentLanguage.name}</span>
        <ChevronDown size={16} className={`text-gray-600 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown */}
          <div className="absolute top-full left-0 mt-2 w-80 bg-white border border-gray-200 rounded-xl shadow-xl z-50 max-h-96 overflow-y-auto">
            <div className="p-4">
              <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
                <Globe size={16} className="mr-2" />
                Choose Language / Pilih Bahasa
              </h3>
              
              {showRegions ? (
                Object.entries(groupedLanguages).map(([region, regionLanguages]) => (
                  <div key={region} className="mb-4">
                    <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2 px-2">
                      {region}
                    </h4>
                    <div className="space-y-1">
                      {regionLanguages.map(language => (
                        <button
                          key={language.code}
                          onClick={() => handleLanguageChange(language.code)}
                          className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                            currentLanguage.code === language.code
                              ? 'bg-blue-50 text-blue-700 border border-blue-200'
                              : 'hover:bg-gray-50 text-gray-700'
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <span className="text-lg">{language.flag}</span>
                            <div className="text-left">
                              <div className="font-medium">{language.name}</div>
                              {showNativeNames && language.nativeName !== language.name && (
                                <div className="text-sm text-gray-500">{language.nativeName}</div>
                              )}
                            </div>
                          </div>
                          {currentLanguage.code === language.code && (
                            <Check size={16} className="text-blue-600" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                <div className="space-y-1">
                  {languages.map(language => (
                    <button
                      key={language.code}
                      onClick={() => handleLanguageChange(language.code)}
                      className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                        currentLanguage.code === language.code
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'hover:bg-gray-50 text-gray-700'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-lg">{language.flag}</span>
                        <div className="text-left">
                          <div className="font-medium">{language.name}</div>
                          {showNativeNames && language.nativeName !== language.name && (
                            <div className="text-sm text-gray-500">{language.nativeName}</div>
                          )}
                        </div>
                      </div>
                      {currentLanguage.code === language.code && (
                        <Check size={16} className="text-blue-600" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-gray-100 p-3">
              <p className="text-xs text-gray-500 text-center">
                🌍 20 languages supported • AI-powered translations
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};