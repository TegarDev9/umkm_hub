import React, { useState } from 'react';
import { Clock, ChefHat, CheckCircle, AlertTriangle } from 'lucide-react';
import type { KitchenTicket } from '../types';

interface KitchenDashboardProps {
  tickets: KitchenTicket[];
  onUpdateTicket: (ticketId: string, status: string) => void;
}

export const KitchenDashboard: React.FC<KitchenDashboardProps> = ({
  tickets,
  onUpdateTicket
}) => {
  const [selectedStation, setSelectedStation] = useState<string>('all');

  const stations = ['all', 'Dapur Utama', 'Minuman', 'Dessert'];
  
  const filteredTickets = selectedStation === 'all' 
    ? tickets 
    : tickets.filter(ticket => ticket.station === selectedStation);

  const sortedTickets = [...filteredTickets].sort((a, b) => {
    // Sort by priority first, then by creation time
    if (a.priority !== b.priority) {
      return a.priority - b.priority;
    }
    return new Date(a.notifiedAt || 0).getTime() - new Date(b.notifiedAt || 0).getTime();
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-red-100 text-red-800 border-red-200';
      case 'preparing': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'ready': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <AlertTriangle size={16} />;
      case 'preparing': return <ChefHat size={16} />;
      case 'ready': return <CheckCircle size={16} />;
      default: return <Clock size={16} />;
    }
  };

  const getPriorityLabel = (priority: number) => {
    switch (priority) {
      case 1: return { label: 'High', color: 'bg-red-500' };
      case 2: return { label: 'Medium', color: 'bg-yellow-500' };
      case 3: return { label: 'Low', color: 'bg-green-500' };
      default: return { label: 'Normal', color: 'bg-blue-500' };
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Kitchen Dashboard</h2>
        <div className="flex space-x-2">
          {stations.map(station => (
            <button
              key={station}
              onClick={() => setSelectedStation(station)}
              className={`px-3 py-1 rounded-full text-sm transition-colors ${
                selectedStation === station
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {station === 'all' ? 'All Stations' : station}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sortedTickets.map(ticket => {
          const priorityInfo = getPriorityLabel(ticket.priority);
          
          return (
            <div
              key={ticket.id}
              className={`border-2 rounded-lg p-4 transition-all hover:shadow-md ${
                ticket.status === 'ready' ? 'opacity-75' : ''
              }`}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <span className={`w-3 h-3 rounded-full ${priorityInfo.color}`} />
                  <span className="font-semibold">#{ticket.orderId.slice(-6)}</span>
                </div>
                <div className={`px-2 py-1 rounded-full text-xs border ${getStatusColor(ticket.status)}`}>
                  <div className="flex items-center space-x-1">
                    {getStatusIcon(ticket.status)}
                    <span className="capitalize">{ticket.status}</span>
                  </div>
                </div>
              </div>

              {/* Station and Time */}
              <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                <span>{ticket.station}</span>
                {ticket.estimatedTime && (
                  <span className="flex items-center">
                    <Clock size={12} className="mr-1" />
                    {ticket.estimatedTime} min
                  </span>
                )}
              </div>

              {/* Items */}
              <div className="space-y-2 mb-4">
                {ticket.items.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span>{item.quantity}x {item.name}</span>
                    {item.notes && (
                      <span className="text-gray-500 text-xs">Note: {item.notes}</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Notes */}
              {ticket.notes && (
                <div className="bg-yellow-50 p-2 rounded text-xs text-gray-600 mb-3">
                  <strong>Notes:</strong> {ticket.notes}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex space-x-2">
                {ticket.status === 'pending' && (
                  <button
                    onClick={() => onUpdateTicket(ticket.id, 'preparing')}
                    className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-2 px-3 rounded text-sm transition-colors"
                  >
                    Start Preparing
                  </button>
                )}
                
                {ticket.status === 'preparing' && (
                  <button
                    onClick={() => onUpdateTicket(ticket.id, 'ready')}
                    className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded text-sm transition-colors"
                  >
                    Mark Ready
                  </button>
                )}
                
                {ticket.status === 'ready' && (
                  <div className="flex-1 text-center py-2 text-sm text-green-600 font-medium">
                    ✓ Ready for Pickup
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {sortedTickets.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <ChefHat size={48} className="mx-auto mb-4 opacity-50" />
          <p>No orders in the kitchen</p>
          <p className="text-sm">New orders will appear here automatically</p>
        </div>
      )}
    </div>
  );
};