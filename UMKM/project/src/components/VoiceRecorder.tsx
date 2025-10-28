import React, { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Play, Square } from 'lucide-react';
import VoiceRecorderService from '../services/VoiceRecorder';
import ApiService from '../services/ApiService';

interface VoiceRecorderProps {
  onTranscriptionComplete: (transcript: string, audioBlob: Blob) => void;
}

export const VoiceRecorder: React.FC<VoiceRecorderProps> = ({
  onTranscriptionComplete,
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const intervalRef = useRef<NodeJS.Timeout>();

  const startRecording = async () => {
    try {
      await VoiceRecorderService.startRecording();
      setIsRecording(true);
      setRecordingTime(0);
      
      intervalRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } catch (error) {
      alert('Error accessing microphone. Please check permissions.');
    }
  };

  const stopRecording = async () => {
    try {
      setIsProcessing(true);
      const blob = await VoiceRecorderService.stopRecording();
      setAudioBlob(blob);
      setAudioUrl(URL.createObjectURL(blob));
      setIsRecording(false);
      
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }

      // Simulate transcription
      setTimeout(() => {
        const mockTranscript = "Halo semua! Hari ini kita ada promo spesial gudeg Yogya dengan harga diskon 20 persen. Rasanya autentik dan enak banget, cocok untuk makan siang atau makan malam bersama keluarga.";
        onTranscriptionComplete(mockTranscript, blob);
        setIsProcessing(false);
      }, 2000);

    } catch (error) {
      alert('Error stopping recording');
      setIsProcessing(false);
    }
  };

  const playRecording = () => {
    if (audioUrl) {
      const audio = new Audio(audioUrl);
      audio.play();
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [audioUrl]);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold mb-4">Voice Recorder</h3>
      
      <div className="text-center">
        {!isRecording && !isProcessing && (
          <button
            onClick={startRecording}
            className="bg-red-500 hover:bg-red-600 text-white rounded-full p-4 transition-colors"
          >
            <Mic size={32} />
          </button>
        )}
        
        {isRecording && (
          <div className="space-y-4">
            <div className="flex items-center justify-center space-x-4">
              <div className="animate-pulse bg-red-500 rounded-full p-4">
                <Mic size={32} className="text-white" />
              </div>
              <div className="text-2xl font-mono text-red-500">
                {formatTime(recordingTime)}
              </div>
            </div>
            <button
              onClick={stopRecording}
              className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg transition-colors"
            >
              <Square size={20} className="inline mr-2" />
              Stop Recording
            </button>
          </div>
        )}
        
        {isProcessing && (
          <div className="space-y-4">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto"></div>
            <p className="text-gray-600">Processing audio...</p>
          </div>
        )}
        
        {audioBlob && !isProcessing && (
          <div className="mt-4 space-y-2">
            <div className="flex justify-center">
              <button
                onClick={playRecording}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                <Play size={16} className="inline mr-2" />
                Play Recording
              </button>
            </div>
            <p className="text-sm text-gray-500">
              Duration: {formatTime(recordingTime)}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};