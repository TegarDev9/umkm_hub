import React from 'react';
import { Calendar, Eye, Heart, Share, MoreHorizontal, Play, Clock, TrendingUp } from 'lucide-react';
import { Campaign } from '../../types';

interface CampaignCardProps {
  campaign: Campaign;
  onEdit?: (campaign: Campaign) => void;
}

export const CampaignCard: React.FC<CampaignCardProps> = ({ campaign, onEdit }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'text-emerald-700 bg-emerald-100 border-emerald-200';
      case 'scheduled': return 'text-blue-700 bg-blue-100 border-blue-200';
      case 'draft': return 'text-gray-700 bg-gray-100 border-gray-200';
      default: return 'text-gray-700 bg-gray-100 border-gray-200';
    }
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'tiktok': return '🎵';
      case 'instagram': return '📷';
      case 'youtube': return '📺';
      default: return '📱';
    }
  };

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'tiktok': return 'bg-pink-100 text-pink-700 border-pink-200';
      case 'instagram': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'youtube': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-3">
            <h3 className="text-lg font-bold text-gray-900 line-clamp-1">{campaign.title}</h3>
            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusColor(campaign.status)}`}>
              {campaign.status === 'published' && <TrendingUp className="w-3 h-3 mr-1" />}
              {campaign.status === 'scheduled' && <Clock className="w-3 h-3 mr-1" />}
              {campaign.status}
            </span>
          </div>
        </div>
        <div className="relative">
          <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Campaign Preview */}
      <div className="mb-4">
        <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
          <p className="text-sm text-gray-700 line-clamp-3 leading-relaxed">{campaign.caption}</p>
          {campaign.transcript && (
            <div className="mt-3 pt-3 border-t border-gray-200">
              <div className="flex items-center space-x-2 mb-2">
                <Play className="w-4 h-4 text-blue-600" />
                <span className="text-xs font-medium text-blue-600">Voice Recording</span>
              </div>
              <p className="text-xs text-gray-600 line-clamp-2">{campaign.transcript}</p>
            </div>
          )}
        </div>
      </div>

      {/* Hashtags */}
      {campaign.hashtags && campaign.hashtags.length > 0 && (
        <div className="mb-4">
          <div className="flex flex-wrap gap-1">
            {campaign.hashtags.slice(0, 4).map((hashtag, index) => (
              <span key={index} className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded-full border border-blue-100">
                {hashtag}
              </span>
            ))}
            {campaign.hashtags.length > 4 && (
              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                +{campaign.hashtags.length - 4} more
              </span>
            )}
          </div>
        </div>
      )}

      {/* Platforms */}
      <div className="flex items-center space-x-2 mb-4">
        <span className="text-xs font-medium text-gray-500">Platforms:</span>
        {campaign.platforms.map((platform, index) => (
          <span key={index} className={`flex items-center space-x-1 text-xs font-medium px-2 py-1 rounded-full border ${getPlatformColor(platform)}`}>
            <span>{getPlatformIcon(platform)}</span>
            <span className="capitalize">{platform}</span>
          </span>
        ))}
      </div>

      {/* Schedule */}
      {campaign.schedules && campaign.schedules.length > 0 && (
        <div className="flex items-center text-sm text-gray-600 mb-4 p-3 bg-blue-50 rounded-xl border border-blue-100">
          <Calendar className="w-4 h-4 mr-2 text-blue-600" />
          <span className="font-medium">Next: {new Date(campaign.schedules[0].scheduledAt).toLocaleDateString('id-ID', {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}</span>
        </div>
      )}

      {/* Engagement Metrics */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-1 text-sm text-gray-600">
            <Eye className="w-4 h-4" />
            <span className="font-medium">1.2K</span>
          </div>
          <div className="flex items-center space-x-1 text-sm text-gray-600">
            <Heart className="w-4 h-4" />
            <span className="font-medium">89</span>
          </div>
          <div className="flex items-center space-x-1 text-sm text-gray-600">
            <Share className="w-4 h-4" />
            <span className="font-medium">23</span>
          </div>
        </div>
        
        {onEdit && (
          <button
            onClick={() => onEdit(campaign)}
            className="text-sm text-blue-600 hover:text-blue-700 font-semibold px-3 py-1 hover:bg-blue-50 rounded-lg transition-colors"
          >
            Edit Campaign
          </button>
        )}
      </div>
    </div>
  );
};