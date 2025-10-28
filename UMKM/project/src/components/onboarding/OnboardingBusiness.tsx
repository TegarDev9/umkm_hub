import React, { useState } from 'react';
import { Store, MapPin, Phone, Mail, User, Building2, Tag, Clock, ChevronRight, Upload, Camera } from 'lucide-react';

interface BusinessInfo {
  businessName: string;
  ownerName: string;
  businessType: string;
  address: string;
  phone: string;
  email: string;
  operatingHours: string;
  description: string;
  logo?: File;
}

interface OnboardingBusinessProps {
  onNext: (data: BusinessInfo) => void;
  onBack: () => void;
}

export const OnboardingBusiness: React.FC<OnboardingBusinessProps> = ({ onNext, onBack }) => {
  const [formData, setFormData] = useState<BusinessInfo>({
    businessName: '',
    ownerName: '',
    businessType: '',
    address: '',
    phone: '',
    email: '',
    operatingHours: '',
    description: ''
  });

  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState(1);

  const businessTypes = [
    'Warung Makan', 'Kedai Kopi', 'Toko Kelontong', 'Bakery', 'Fashion',
    'Elektronik', 'Kecantikan', 'Aksesoris', 'Makanan Ringan', 'Lainnya'
  ];

  const handleInputChange = (field: keyof BusinessInfo, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, logo: file }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    onNext(formData);
  };

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return formData.businessName && formData.ownerName && formData.businessType;
      case 2:
        return formData.address && formData.phone && formData.email;
      case 3:
        return formData.operatingHours && formData.description;
      default:
        return true;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-2xl mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-700 rounded-full mb-4">
            <Building2 size={32} className="text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Setup Bisnis Anda
          </h1>
          <p className="text-lg text-gray-600">
            Langkah {currentStep} dari 3 - Mari kita kenali bisnis Anda
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-500 mb-2">
            <span>Informasi Dasar</span>
            <span>Kontak & Lokasi</span>
            <span>Detail Bisnis</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-600 to-purple-700 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / 3) * 100}%` }}
            />
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-6">
          {/* Step 1: Basic Info */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Store className="mr-3 text-blue-600" size={28} />
                Informasi Dasar
              </h2>

              {/* Logo Upload */}
              <div className="text-center">
                <div className="inline-block relative">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center border-4 border-white shadow-lg overflow-hidden">
                    {logoPreview ? (
                      <img src={logoPreview} alt="Logo" className="w-full h-full object-cover" />
                    ) : (
                      <Camera size={32} className="text-gray-400" />
                    )}
                  </div>
                  <label className="absolute -bottom-2 -right-2 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-700 transition-colors shadow-lg">
                    <Upload size={16} className="text-white" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                <p className="text-sm text-gray-500 mt-2">Upload logo bisnis (opsional)</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nama Bisnis *
                  </label>
                  <input
                    type="text"
                    value={formData.businessName}
                    onChange={(e) => handleInputChange('businessName', e.target.value)}
                    placeholder="Warung Makan Sederhana"
                    className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:border-blue-500 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nama Pemilik *
                  </label>
                  <input
                    type="text"
                    value={formData.ownerName}
                    onChange={(e) => handleInputChange('ownerName', e.target.value)}
                    placeholder="Budi Santoso"
                    className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:border-blue-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Jenis Bisnis *
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {businessTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => handleInputChange('businessType', type)}
                      className={`p-3 rounded-xl text-sm font-medium transition-all ${
                        formData.businessType === type
                          ? 'bg-blue-600 text-white shadow-lg'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Contact & Location */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <MapPin className="mr-3 text-blue-600" size={28} />
                Kontak & Lokasi
              </h2>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Alamat Lengkap *
                </label>
                <textarea
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder="Jl. Merdeka No. 123, Jakarta Pusat"
                  rows={3}
                  className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:border-blue-500 focus:outline-none transition-colors resize-none"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nomor Telepon *
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="081234567890"
                    className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:border-blue-500 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="budi@warungmakan.com"
                    className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:border-blue-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Business Details */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Tag className="mr-3 text-blue-600" size={28} />
                Detail Bisnis
              </h2>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Jam Operasional *
                </label>
                <input
                  type="text"
                  value={formData.operatingHours}
                  onChange={(e) => handleInputChange('operatingHours', e.target.value)}
                  placeholder="Senin-Sabtu: 08:00-20:00, Minggu: 10:00-18:00"
                  className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:border-blue-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Deskripsi Bisnis *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Warung makan keluarga yang menyajikan masakan Indonesia autentik dengan cita rasa khas..."
                  rows={4}
                  className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:border-blue-500 focus:outline-none transition-colors resize-none"
                />
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={currentStep === 1 ? onBack : () => setCurrentStep(prev => prev - 1)}
              className="text-gray-600 hover:text-gray-800 px-6 py-3 rounded-2xl font-medium transition-colors"
            >
              Kembali
            </button>

            {currentStep < 3 ? (
              <button
                onClick={() => setCurrentStep(prev => prev + 1)}
                disabled={!isStepValid(currentStep)}
                className="bg-gradient-to-r from-blue-600 to-purple-700 hover:from-blue-700 hover:to-purple-800 disabled:opacity-50 disabled:cursor-not-allowed text-white px-8 py-3 rounded-2xl font-semibold transition-all shadow-lg hover:shadow-xl flex items-center"
              >
                Lanjutkan
                <ChevronRight size={20} className="ml-2" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!isStepValid(currentStep)}
                className="bg-gradient-to-r from-green-600 to-teal-700 hover:from-green-700 hover:to-teal-800 disabled:opacity-50 disabled:cursor-not-allowed text-white px-8 py-3 rounded-2xl font-semibold transition-all shadow-lg hover:shadow-xl flex items-center"
              >
                Selesaikan Setup
                <ChevronRight size={20} className="ml-2" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};