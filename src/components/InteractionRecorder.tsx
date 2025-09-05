import React from 'react';
import { motion } from 'framer-motion';
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Square, 
  Play, 
  Pause,
  MapPin,
  Clock,
  AlertTriangle
} from 'lucide-react';
import { cn } from '../utils/cn';
import { ComponentVariant, RecordingSession } from '../types';
import { useAppStore } from '../stores/appStore';
import { recordingService } from '../services/recordingService';

interface InteractionRecorderProps extends ComponentVariant {
  onRecordingStart?: (session: RecordingSession) => void;
  onRecordingStop?: (fileURL: string, duration: number) => void;
  className?: string;
}

export function InteractionRecorder({ 
  variant = 'idle',
  onRecordingStart,
  onRecordingStop,
  className 
}: InteractionRecorderProps) {
  const { 
    isRecording, 
    currentRecording, 
    startRecording, 
    stopRecording, 
    updateRecording,
    preferredLanguage 
  } = useAppStore();

  const [hasVideo, setHasVideo] = React.useState(true);
  const [hasAudio, setHasAudio] = React.useState(true);
  const [location, setLocation] = React.useState<{ latitude: number; longitude: number; address?: string } | null>(null);
  const [duration, setDuration] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const isActive = variant === 'active' || isRecording;
  const durationRef = React.useRef<NodeJS.Timeout>();

  // Update duration counter
  React.useEffect(() => {
    if (isRecording && !isPaused && currentRecording) {
      durationRef.current = setInterval(() => {
        const elapsed = Math.floor((Date.now() - currentRecording.startTime.getTime()) / 1000);
        setDuration(elapsed);
      }, 1000);
    } else {
      if (durationRef.current) {
        clearInterval(durationRef.current);
      }
    }

    return () => {
      if (durationRef.current) {
        clearInterval(durationRef.current);
      }
    };
  }, [isRecording, isPaused, currentRecording]);

  // Get location on component mount
  React.useEffect(() => {
    getCurrentLocation();
  }, []);

  const getCurrentLocation = async () => {
    try {
      const result = await recordingService.getCurrentLocation();
      if (result.success) {
        setLocation(result.data);
      }
    } catch (error) {
      console.error('Failed to get location:', error);
    }
  };

  const handleStartRecording = async () => {
    setError(null);

    try {
      const result = await recordingService.startRecording('current-user', {
        video: hasVideo,
        audio: hasAudio,
        location: location ? { latitude: location.latitude, longitude: location.longitude } : undefined,
      });

      if (result.success && result.data) {
        startRecording(result.data);
        onRecordingStart?.(result.data);
        setDuration(0);
      } else {
        setError(result.error || 'Failed to start recording');
      }
    } catch (error) {
      setError('Failed to start recording. Please check permissions.');
      console.error('Recording error:', error);
    }
  };

  const handleStopRecording = async () => {
    try {
      const result = await recordingService.stopRecording();
      
      if (result.success && result.data) {
        stopRecording();
        onRecordingStop?.(result.data.fileURL, result.data.duration);
        setDuration(0);
      } else {
        setError(result.error || 'Failed to stop recording');
      }
    } catch (error) {
      setError('Failed to stop recording');
      console.error('Stop recording error:', error);
    }
  };

  const handlePauseResume = () => {
    if (isPaused) {
      recordingService.resumeRecording();
      setIsPaused(false);
    } else {
      recordingService.pauseRecording();
      setIsPaused(true);
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getRecordingStatusText = () => {
    if (isPaused) {
      return preferredLanguage === 'es' ? 'Pausado' : 'Paused';
    }
    if (isRecording) {
      return preferredLanguage === 'es' ? 'Grabando' : 'Recording';
    }
    return preferredLanguage === 'es' ? 'Listo para grabar' : 'Ready to record';
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        'bg-surface rounded-lg border shadow-card overflow-hidden',
        isActive ? 'border-danger/50 shadow-lg' : 'border-primary/20',
        className
      )}
    >
      {/* Header */}
      <div className={cn(
        'px-4 py-3 border-b',
        isActive ? 'bg-danger/10 border-danger/20' : 'border-primary/20'
      )}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className={cn(
              'w-3 h-3 rounded-full',
              isRecording && !isPaused ? 'bg-danger animate-pulse' : 'bg-textSecondary'
            )} />
            <h3 className="text-sm font-medium text-textPrimary">
              {getRecordingStatusText()}
            </h3>
          </div>
          
          {isRecording && (
            <div className="text-sm font-mono text-textPrimary">
              {formatDuration(duration)}
            </div>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="p-4">
        {/* Recording Options (when not recording) */}
        {!isRecording && (
          <div className="mb-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-textSecondary">
                {preferredLanguage === 'es' ? 'Opciones de grabación:' : 'Recording options:'}
              </span>
            </div>
            
            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setHasVideo(!hasVideo)}
                className={cn(
                  'flex items-center space-x-2 px-3 py-2 rounded-md text-sm transition-colors',
                  hasVideo 
                    ? 'bg-accent text-bg' 
                    : 'bg-primary/50 text-textSecondary hover:text-textPrimary'
                )}
              >
                {hasVideo ? <Video size={16} /> : <VideoOff size={16} />}
                <span>{preferredLanguage === 'es' ? 'Video' : 'Video'}</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setHasAudio(!hasAudio)}
                className={cn(
                  'flex items-center space-x-2 px-3 py-2 rounded-md text-sm transition-colors',
                  hasAudio 
                    ? 'bg-accent text-bg' 
                    : 'bg-primary/50 text-textSecondary hover:text-textPrimary'
                )}
              >
                {hasAudio ? <Mic size={16} /> : <MicOff size={16} />}
                <span>{preferredLanguage === 'es' ? 'Audio' : 'Audio'}</span>
              </motion.button>
            </div>
          </div>
        )}

        {/* Location Info */}
        {location && (
          <div className="mb-4 p-3 bg-primary/20 rounded-md">
            <div className="flex items-center space-x-2 text-sm text-textSecondary">
              <MapPin size={14} />
              <span>
                {location.address || `${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`}
              </span>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 bg-danger/20 border border-danger/30 rounded-md">
            <div className="flex items-center space-x-2 text-sm text-danger">
              <AlertTriangle size={14} />
              <span>{error}</span>
            </div>
          </div>
        )}

        {/* Main Controls */}
        <div className="flex items-center justify-center space-x-4">
          {!isRecording ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleStartRecording}
              disabled={!hasVideo && !hasAudio}
              className="flex items-center space-x-2 px-6 py-3 bg-danger hover:bg-red-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors"
            >
              <Video size={20} />
              <span>
                {preferredLanguage === 'es' ? 'Iniciar Grabación' : 'Start Recording'}
              </span>
            </motion.button>
          ) : (
            <div className="flex items-center space-x-3">
              {/* Pause/Resume Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handlePauseResume}
                className="flex items-center space-x-2 px-4 py-2 bg-primary hover:bg-primary/80 text-textPrimary rounded-lg transition-colors"
              >
                {isPaused ? <Play size={16} /> : <Pause size={16} />}
                <span className="text-sm">
                  {isPaused 
                    ? (preferredLanguage === 'es' ? 'Reanudar' : 'Resume')
                    : (preferredLanguage === 'es' ? 'Pausar' : 'Pause')
                  }
                </span>
              </motion.button>

              {/* Stop Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleStopRecording}
                className="flex items-center space-x-2 px-4 py-2 bg-danger hover:bg-red-600 text-white rounded-lg transition-colors"
              >
                <Square size={16} />
                <span className="text-sm">
                  {preferredLanguage === 'es' ? 'Detener' : 'Stop'}
                </span>
              </motion.button>
            </div>
          )}
        </div>

        {/* Recording Info */}
        {isRecording && (
          <div className="mt-4 pt-4 border-t border-primary/20">
            <div className="flex items-center justify-between text-xs text-textSecondary">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <Clock size={12} />
                  <span>{formatDuration(duration)}</span>
                </div>
                {location && (
                  <div className="flex items-center space-x-1">
                    <MapPin size={12} />
                    <span>
                      {preferredLanguage === 'es' ? 'Ubicación guardada' : 'Location saved'}
                    </span>
                  </div>
                )}
              </div>
              <div className="text-xs">
                {hasVideo && hasAudio ? 'Video + Audio' : hasVideo ? 'Video only' : 'Audio only'}
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
