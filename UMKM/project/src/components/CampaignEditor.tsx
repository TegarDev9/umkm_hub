import React, { useState } from 'react';
import { Hash, Calendar, Send, Instagram, Youtube } from 'lucide-react';
import type { Campaign } from '../types';

interface CampaignEditorProps {
  campaign: Partial<Campaign>;
  onSave: (campaign: Partial<Campaign>) => void;
  onSchedule: (campaign: Partial<Campaign>, scheduleDate: Date) => void;
}

export const CampaignEditor: React.FC<CampaignEditorProps> = ({
  campaign,
  onSave,
  onSchedule,
}) => {
  const [editedCampaign, setEditedCampaign] = useState(campaign);
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleTime, setScheduleTime] = useState('');

  const suggestedHashtags = [
    '#umkm', '#viral', '#fyp', '#makananenak', '#kuliner',
    '#indonesia', '#promo', '#diskon', '#makananlokal', '#trending'
  ];

  const updateCaption = (caption: string) => {
    setEditedCampaign(prev => ({ ...prev, caption }));
  };

  const addHashtag = (hashtag: string) => {
    const currentHashtags = editedCampaign.hashtags || [];
    if (!currentHashtags.includes(hashtag)) {
      setEditedCampaign(prev => ({
        ...prev,
        hashtags: [...currentHashtags, hashtag]
      }));
    }
  };

  const removeHashtag = (hashtag: string) => {
    setEditedCampaign(prev => ({
      ...prev,
      hashtags: (prev.hashtags || []).filter(h => h !== hashtag)
    }));
  };

  const togglePlatform = (platform: 'tiktok' | 'instagram' | 'youtube') => {
    const currentPlatforms = editedCampaign.platforms || [];
    const isSelected = currentPlatforms.includes(platform);
    
    setEditedCampaign(prev => ({
      ...prev,
      platforms: isSelected 
        ? currentPlatforms.filter(p => p !== platform)
        : [...currentPlatforms, platform]
    }));
  };

  const handleSave = () => {
    onSave(editedCampaign);
  };

  const handleSchedule = () => {
    if (scheduleDate && scheduleTime) {
      const scheduledAt = new Date(`${scheduleDate}T${scheduleTime}`);
      onSchedule(editedCampaign, scheduledAt);
    }
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'tiktok':
        return '🎵';
      case 'instagram':
        return <Instagram size={20} />;
      case 'youtube':
        return <Youtube size={20} />;
      default:
        return '📱';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
      <h3 className="text-xl font-semibold">Campaign Editor</h3>
      
      {/* Campaign Title */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Campaign Title
        </label>
        <input
          type="text"
          value={editedCampaign.title || ''}
          onChange={(e) => setEditedCampaign(prev => ({ ...prev, title: e.target.value }))}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Enter campaign title..."
        />
      </div>

      {/* Transcript Display */}
      {editedCampaign.transcript && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Transcript
          </label>
          <div className="bg-gray-50 p-3 rounded-lg text-sm text-gray-600">
            {editedCampaign.transcript}
          </div>
        </div>
      )}
      
      {/* Caption Editor */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Caption ({editedCampaign.caption?.length || 0}/2200)
        </label>
        <textarea
          value={editedCampaign.caption || ''}
          onChange={(e) => updateCaption(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg h-32 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Write your caption here..."
          maxLength={2200}
        />
      </div>
      
      {/* Hashtag Manager */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Hashtags
        </label>
        <div className="space-y-3">
          {/* Selected hashtags */}
          <div className="flex flex-wrap gap-2">
            {(editedCampaign.hashtags || []).map(hashtag => (
              <span
                key={hashtag}
                className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm cursor-pointer hover:bg-blue-200"
                onClick={() => removeHashtag(hashtag)}
              >
                {hashtag} ✕
              </span>
            ))}
          </div>
          
          {/* Suggested hashtags */}
          <div className="border-t pt-3">
            <p className="text-xs text-gray-500 mb-2">Suggested hashtags:</p>
            <div className="flex flex-wrap gap-2">
              {suggestedHashtags
                .filter(tag => !(editedCampaign.hashtags || []).includes(tag))
                .map(hashtag => (
                  <span
                    key={hashtag}
                    className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-sm cursor-pointer hover:bg-gray-200"
                    onClick={() => addHashtag(hashtag)}
                  >
                    <Hash size={12} className="inline mr-1" />
                    {hashtag.slice(1)}
                  </span>
                ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Platform Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Platforms
        </label>
        <div className="grid grid-cols-3 gap-3">
          {['tiktok', 'instagram', 'youtube'].map(platform => (
            <button
              key={platform}
              onClick={() => togglePlatform(platform as any)}
              className={`p-3 rounded-lg border-2 transition-colors text-center ${
                (editedCampaign.platforms || []).includes(platform as any)
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="text-2xl mb-1">{getPlatformIcon(platform)}</div>
              <div className="text-sm font-medium capitalize">{platform}</div>
            </button>
          ))}
        </div>
      </div>
      
      {/* Scheduling */}
      <div className="border-t pt-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Schedule Publication (Optional)
        </label>
        <div className="grid grid-cols-2 gap-3">
          <input
            type="date"
            value={scheduleDate}
            onChange={(e) => setScheduleDate(e.target.value)}
            className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            min={new Date().toISOString().split('T')[0]}
          />
          <input
            type="time"
            value={scheduleTime}
            onChange={(e) => setScheduleTime(e.target.value)}
            className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
      
      {/* Action Buttons */}
      <div className="flex gap-3 pt-4 border-t">
        <button
          onClick={handleSave}
          className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-3 px-4 rounded-lg transition-colors"
        >
          Save Draft
        </button>
        
        {scheduleDate && scheduleTime && (
          <button
            onClick={handleSchedule}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg transition-colors flex items-center justify-center"
          >
            <Calendar size={16} className="mr-2" />
            Schedule
          </button>
        )}
        
        <button
          onClick={() => onSchedule(editedCampaign, new Date())}
          className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg transition-colors flex items-center justify-center"
        >
          <Send size={16} className="mr-2" />
          Publish Now
        </button>
      </div>
    </div>
  );
};