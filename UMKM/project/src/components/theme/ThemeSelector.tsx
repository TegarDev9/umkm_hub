import React, { useState } from 'react';
import { Palette, Check, X, Sparkles, Store } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

interface ThemeSelectorProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({ isOpen = false, onClose }) => {
  const { currentTheme, setTheme, themes } = useTheme();
  const [isModalOpen, setIsModalOpen] = useState(isOpen);

  const categories = [...new Set(themes.map(theme => theme.category))];

  const handleThemeSelect = (themeId: string) => {
    setTheme(themeId);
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
        className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
        style={{
          background: `var(--gradient-primary)`,
          color: 'white'
        }}
      >
        <Palette size={20} />
        <span className="font-medium">Ganti Theme</span>
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div 
        className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
        style={{ 
          backgroundColor: 'var(--color-surface)',
          borderRadius: 'var(--border-radius)',
          boxShadow: 'var(--shadow-large)'
        }}
      >
        {/* Header */}
        <div 
          className="p-6 text-white relative overflow-hidden"
          style={{ background: 'var(--gradient-primary)' }}
        >
          <div className="flex items-center justify-between relative z-10">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Palette size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Pilih Theme UMKM</h2>
                <p className="opacity-90">Sesuaikan tampilan dengan jenis bisnis Anda</p>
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

        {/* Current Theme Display */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <div 
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl shadow-lg"
              style={{ 
                background: 'var(--gradient-primary)',
                borderRadius: 'var(--border-radius)'
              }}
            >
              {currentTheme.icon}
            </div>
            <div>
              <h3 className="text-xl font-bold" style={{ color: 'var(--color-text)' }}>
                Theme Aktif: {currentTheme.name}
              </h3>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                {currentTheme.description}
              </p>
              <div className="flex items-center space-x-2 mt-2">
                <Store size={14} style={{ color: 'var(--color-primary)' }} />
                <span className="text-xs font-medium" style={{ color: 'var(--color-primary)' }}>
                  {currentTheme.category}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Theme Categories */}
        <div className="p-6 overflow-y-auto max-h-96">
          {categories.map(category => (
            <div key={category} className="mb-8">
              <h4 
                className="text-lg font-semibold mb-4 flex items-center space-x-2"
                style={{ color: 'var(--color-text)' }}
              >
                <span>{category}</span>
                <span 
                  className="text-xs px-2 py-1 rounded-full"
                  style={{ 
                    backgroundColor: 'var(--color-primary)',
                    color: 'white'
                  }}
                >
                  {themes.filter(t => t.category === category).length}
                </span>
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {themes
                  .filter(theme => theme.category === category)
                  .map(theme => (
                    <button
                      key={theme.id}
                      onClick={() => handleThemeSelect(theme.id)}
                      className={`relative p-4 rounded-2xl border-2 transition-all duration-300 text-left hover:shadow-lg transform hover:scale-105 ${
                        currentTheme.id === theme.id
                          ? 'border-blue-500 bg-blue-50 shadow-lg scale-105'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                      style={{
                        borderRadius: 'var(--border-radius)',
                        boxShadow: currentTheme.id === theme.id 
                          ? `0 0 0 3px ${theme.colors.primary}20` 
                          : 'var(--shadow-small)'
                      }}
                    >
                      {/* Theme Preview */}
                      <div className="mb-4">
                        <div 
                          className="w-full h-20 rounded-lg mb-3 relative overflow-hidden"
                          style={{ 
                            background: theme.colors.gradient,
                            borderRadius: 'calc(var(--border-radius) * 0.5)'
                          }}
                        >
                          <div className="absolute inset-0 bg-black/10"></div>
                          <div className="absolute bottom-2 left-2 text-white text-2xl">
                            {theme.icon}
                          </div>
                          <div className="absolute top-2 right-2">
                            <div 
                              className="w-6 h-6 rounded-full"
                              style={{ backgroundColor: theme.colors.accent }}
                            ></div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <h3 
                            className="font-semibold text-lg"
                            style={{ 
                              color: theme.colors.text,
                              fontFamily: theme.fonts.primary 
                            }}
                          >
                            {theme.name}
                          </h3>
                          {currentTheme.id === theme.id && (
                            <div 
                              className="w-6 h-6 rounded-full flex items-center justify-center"
                              style={{ backgroundColor: theme.colors.primary }}
                            >
                              <Check size={16} className="text-white" />
                            </div>
                          )}
                        </div>
                        
                        <p 
                          className="text-sm mt-1 line-clamp-2"
                          style={{ 
                            color: theme.colors.textSecondary,
                            fontFamily: theme.fonts.secondary 
                          }}
                        >
                          {theme.description}
                        </p>
                      </div>

                      {/* Color Palette */}
                      <div className="flex space-x-1">
                        <div 
                          className="w-4 h-4 rounded-full border border-white shadow-sm"
                          style={{ backgroundColor: theme.colors.primary }}
                        ></div>
                        <div 
                          className="w-4 h-4 rounded-full border border-white shadow-sm"
                          style={{ backgroundColor: theme.colors.secondary }}
                        ></div>
                        <div 
                          className="w-4 h-4 rounded-full border border-white shadow-sm"
                          style={{ backgroundColor: theme.colors.accent }}
                        ></div>
                        <div 
                          className="w-4 h-4 rounded-full border border-white shadow-sm"
                          style={{ backgroundColor: theme.colors.success }}
                        ></div>
                      </div>

                      {/* Current Theme Badge */}
                      {currentTheme.id === theme.id && (
                        <div className="absolute -top-2 -right-2">
                          <div 
                            className="px-2 py-1 rounded-full text-xs font-bold text-white shadow-lg"
                            style={{ backgroundColor: theme.colors.primary }}
                          >
                            AKTIF
                          </div>
                        </div>
                      )}
                    </button>
                  ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-600">
                💡 <strong>Tips:</strong> Theme akan tersimpan otomatis dan berlaku untuk semua halaman
              </p>
            </div>
            <button
              onClick={closeModal}
              className="px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-xl font-medium transition-colors"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};