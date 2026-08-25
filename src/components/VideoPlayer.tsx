import React, { useEffect, useRef, useState, useCallback } from 'react';
import Hls from 'hls.js';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  RotateCcw,
  RotateCw,
  Server,
  AlertTriangle,
  Settings,
  Check,
  Radio,
} from 'lucide-react';
import { StreamSource } from '../types';
import { useSettings } from '../hooks/useSettings';
import { translations } from '../translations';

interface VideoPlayerProps {
  title: string;
  subtitle?: string;
  sources: StreamSource[];
  activeSourceIndex: number;
  onSelectSource: (index: number) => void;
  onProgress?: (progressSec: number, durationSec: number) => void;
  initialTime?: number;
  isLive?: boolean;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  title,
  subtitle,
  sources,
  activeSourceIndex,
  onSelectSource,
  onProgress,
  initialTime = 0,
  isLive = false,
}) => {
  const { settings } = useSettings();
  const t = translations[settings.language] || translations.ar;

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const hlsRef = useRef<Hls | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [qualities, setQualities] = useState<Array<{ id: number; label: string }>>([]);
  const [selectedQuality, setSelectedQuality] = useState<number>(-1); // -1 = Auto

  const controlsTimeoutRef = useRef<any>(null);
  const currentSource = sources[activeSourceIndex] || sources[0];

  // Initialize and load video source
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !currentSource?.url) return;

    setError(null);
    setIsLoading(true);

    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }

    const isHls = currentSource.url.includes('.m3u8') || currentSource.type === 'hls';

    if (isHls && Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: settings.hlsBoost,
        lowLatencyMode: true,
        backBufferLength: 90,
        maxBufferLength: 30,
        maxMaxBufferLength: 60,
      });

      hlsRef.current = hls;
      hls.loadSource(currentSource.url);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, (_, data) => {
        setIsLoading(false);
        const availableQualities = data.levels.map((lvl, index) => ({
          id: index,
          label: `${lvl.height}p`,
        }));
        setQualities(availableQualities);

        // Apply autoSkipIntro setting
        if (settings.autoSkipIntro && initialTime === 0 && !isLive) {
          video.currentTime = 85;
        } else if (initialTime > 0) {
          video.currentTime = initialTime;
        }

        video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      });

      hls.on(Hls.Events.ERROR, (_, data) => {
        if (data.fatal) {
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              hls.startLoad();
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              hls.recoverMediaError();
              break;
            default:
              hls.destroy();
              setError(settings.language === 'ar' ? 'تعذر تشغيل هذا السيرفر، يرجى التبديل لسيرفر آخر' : 'Failed to stream this server. Please switch servers.');
              break;
          }
        }
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl') || !isHls) {
      // Native MP4 or Safari HLS
      video.src = currentSource.url;
      video.addEventListener('loadedmetadata', () => {
        setIsLoading(false);
        if (settings.autoSkipIntro && initialTime === 0 && !isLive) {
          video.currentTime = 85;
        } else if (initialTime > 0) {
          video.currentTime = initialTime;
        }
        video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      });
      video.addEventListener('error', () => {
        setError(settings.language === 'ar' ? 'حدث خطأ في تحميل الفيديو' : 'Error loading video source');
      });
    }

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [currentSource?.url, activeSourceIndex, settings.hlsBoost, settings.autoSkipIntro]);

  // Handle Play/Pause
  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, []);

  // Handle Seek
  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video) return;
    const newTime = parseFloat(e.target.value);
    video.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const skipTime = (seconds: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = Math.max(0, Math.min(video.currentTime + seconds, duration));
  };

  // Handle Volume
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video) return;
    const val = parseFloat(e.target.value);
    video.volume = val;
    setVolume(val);
    setIsMuted(val === 0);
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    if (isMuted) {
      video.muted = false;
      video.volume = volume || 1;
      setIsMuted(false);
    } else {
      video.muted = true;
      setIsMuted(true);
    }
  };

  // Fullscreen
  const toggleFullscreen = () => {
    const container = containerRef.current;
    if (!container) return;

    if (!document.fullscreenElement) {
      container.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  // Quality Selection in HLS
  const handleSelectQuality = (qualityId: number) => {
    if (hlsRef.current) {
      hlsRef.current.currentLevel = qualityId;
      setSelectedQuality(qualityId);
    }
    setShowSettings(false);
  };

  // Playback Rate
  const handleRateChange = (rate: number) => {
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
      setPlaybackRate(rate);
    }
    setShowSettings(false);
  };

  // Autohide controls on inactivity
  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) setShowControls(false);
    }, 3500);
  };

  // Time formatting helper
  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs < 0) return '00:00';
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = Math.floor(secs % 60);
    if (h > 0) {
      return `${h}:${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
    }
    return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="w-full space-y-4">
      {/* Player Frame */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => isPlaying && setShowControls(false)}
        className="relative w-full aspect-video bg-black rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-white/10 group select-none"
      >
        <video
          ref={videoRef}
          onClick={togglePlay}
          onTimeUpdate={() => {
            const video = videoRef.current;
            if (video) {
              setCurrentTime(video.currentTime);
              if (onProgress && video.duration) {
                onProgress(video.currentTime, video.duration);
              }
            }
          }}
          onDurationChange={() => {
            if (videoRef.current) setDuration(videoRef.current.duration);
          }}
          onWaiting={() => setIsLoading(true)}
          onPlaying={() => {
            setIsLoading(false);
            setIsPlaying(true);
          }}
          onPause={() => setIsPlaying(false)}
          playsInline
          className="w-full h-full object-contain cursor-pointer"
        />

        {/* Loading Spinner Overlay */}
        {isLoading && !error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm pointer-events-none z-20">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-4 border-red-600/20 border-t-red-600 animate-spin mb-3" />
            <p className="text-white text-xs font-bold tracking-wider animate-pulse font-heading">
              {settings.language === 'ar' ? 'جاري تجهيز وبث الفيديو...' : (settings.language === 'es' ? 'Cargando transmisión de video...' : 'Loading video stream...')}
            </p>
          </div>
        )}

        {/* Playback Error State Overlay */}
        {error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 backdrop-blur-md p-6 text-center z-30 space-y-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-red-600/20 border border-red-500/40 flex items-center justify-center text-red-400">
              <AlertTriangle className="w-7 h-7 sm:w-8 sm:h-8" />
            </div>
            <div className="max-w-md space-y-1.5">
              <h4 className="text-base sm:text-lg font-black text-white font-heading">
                {settings.language === 'ar' ? 'تنبيه في السيرفر' : 'Server Stream Alert'}
              </h4>
              <p className="text-xs sm:text-sm text-gray-300">{error}</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              {sources.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => onSelectSource(idx)}
                  data-tv-focus="true"
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    idx === activeSourceIndex
                      ? 'bg-red-600 text-white shadow-md'
                      : 'bg-white/10 hover:bg-white/20 text-gray-200 border border-white/10'
                  }`}
                >
                  <Server className="w-3.5 h-3.5" />
                  <span>{s.serverName || s.quality || `Server ${idx + 1}`}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Top Header Bar */}
        <div
          className={`absolute top-0 inset-x-0 p-3 sm:p-6 bg-gradient-to-b from-black/85 via-black/40 to-transparent transition-opacity duration-300 flex items-center justify-between z-20 ${
            showControls || !isPlaying ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <div>
            <h3 className="text-sm sm:text-lg font-black text-white font-heading line-clamp-1 drop-shadow-md">
              {title}
            </h3>
            {subtitle && (
              <p className="text-[11px] sm:text-xs text-gray-300 font-medium line-clamp-1 mt-0.5">{subtitle}</p>
            )}
          </div>

          <div className="flex items-center gap-2">
            {isLive && (
              <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-red-600 text-white text-[10px] sm:text-xs font-black animate-pulse shadow-lg shadow-red-600/50">
                <Radio className="w-3 h-3" />
                <span>{t.liveNow}</span>
              </span>
            )}
            <span className="px-2 py-0.5 rounded-lg bg-black/60 border border-white/10 text-[10px] sm:text-[11px] font-bold text-gray-200 backdrop-blur-md">
              {currentSource?.serverName || currentSource?.quality || 'Auto'}
            </span>
          </div>
        </div>

        {/* Bottom Control Bar */}
        <div
          className={`absolute bottom-0 inset-x-0 p-3 sm:p-6 bg-gradient-to-t from-black/90 via-black/60 to-transparent transition-opacity duration-300 space-y-2 sm:space-y-3 z-20 ${
            showControls || !isPlaying ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          {/* Progress Timeline Slider (for VOD / Non-live) */}
          {!isLive && duration > 0 && (
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="text-[10px] sm:text-[11px] font-mono text-gray-300 font-medium">
                {formatTime(currentTime)}
              </span>
              <input
                type="range"
                min="0"
                max={duration || 100}
                step="0.1"
                value={currentTime}
                onChange={handleSeek}
                className="flex-1 h-1 sm:h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-red-600 hover:h-2 sm:hover:h-2.5 transition-all"
              />
              <span className="text-[10px] sm:text-[11px] font-mono text-gray-400 font-medium">
                {formatTime(duration)}
              </span>
            </div>
          )}

          {/* Controls Bottom Row */}
          <div className="flex items-center justify-between">
            {/* Left Controls: Play, Skip, Volume */}
            <div className="flex items-center gap-1.5 sm:gap-4">
              <button
                onClick={togglePlay}
                data-tv-focus="true"
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-red-600 hover:bg-red-500 text-white flex items-center justify-center transition-transform hover:scale-105 shadow-md shadow-red-600/40 cursor-pointer"
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause className="w-4 h-4 sm:w-5 sm:h-5 fill-white" /> : <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-white ml-0.5" />}
              </button>

              {!isLive && (
                <>
                  <button
                    onClick={() => skipTime(-10)}
                    data-tv-focus="true"
                    title="-10s"
                    className="p-1.5 sm:p-2 rounded-xl text-gray-300 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>

                  <button
                    onClick={() => skipTime(10)}
                    data-tv-focus="true"
                    title="+10s"
                    className="p-1.5 sm:p-2 rounded-xl text-gray-300 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                  >
                    <RotateCw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                </>
              )}

              {/* Volume */}
              <div className="flex items-center gap-1 group/vol">
                <button
                  onClick={toggleMute}
                  data-tv-focus="true"
                  className="p-1.5 sm:p-2 rounded-xl text-gray-300 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                >
                  {isMuted || volume === 0 ? <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-400" /> : <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-14 sm:w-20 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-red-600 hidden sm:block"
                />
              </div>
            </div>

            {/* Right Controls: Settings, Fullscreen */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* Settings Dropdown (Quality & Speed) */}
              <div className="relative">
                <button
                  onClick={() => setShowSettings(!showSettings)}
                  data-tv-focus="true"
                  className="p-1.5 sm:p-2 rounded-xl text-gray-300 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                  title="Playback Settings"
                >
                  <Settings className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>

                {showSettings && (
                  <div className="absolute bottom-12 left-0 w-48 bg-[#0e0e0e] border border-white/10 rounded-2xl p-3 shadow-2xl space-y-3 text-xs z-30">
                    {qualities.length > 0 && (
                      <div>
                        <span className="font-bold text-gray-400 block mb-1.5">{t.quality}</span>
                        <div className="space-y-1">
                          <button
                            onClick={() => handleSelectQuality(-1)}
                            className={`w-full text-right px-2.5 py-1.5 rounded-lg flex items-center justify-between cursor-pointer ${
                              selectedQuality === -1 ? 'bg-red-600 text-white font-bold' : 'text-gray-300 hover:bg-white/5'
                            }`}
                          >
                            <span>Auto</span>
                            {selectedQuality === -1 && <Check className="w-3.5 h-3.5" />}
                          </button>
                          {qualities.map((q) => (
                            <button
                              key={q.id}
                              onClick={() => handleSelectQuality(q.id)}
                              className={`w-full text-right px-2.5 py-1.5 rounded-lg flex items-center justify-between cursor-pointer ${
                                selectedQuality === q.id ? 'bg-red-600 text-white font-bold' : 'text-gray-300 hover:bg-white/5'
                              }`}
                            >
                              <span>{q.label}</span>
                              {selectedQuality === q.id && <Check className="w-3.5 h-3.5" />}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {!isLive && (
                      <div>
                        <span className="font-bold text-gray-400 block mb-1.5">
                          {settings.language === 'ar' ? 'سرعة التشغيل' : (settings.language === 'es' ? 'Velocidad' : 'Playback Speed')}
                        </span>
                        <div className="grid grid-cols-3 gap-1">
                          {[0.75, 1, 1.25, 1.5, 2].map((rate) => (
                            <button
                              key={rate}
                              onClick={() => handleRateChange(rate)}
                              className={`py-1 rounded-lg text-center font-mono cursor-pointer ${
                                playbackRate === rate ? 'bg-red-600 text-white font-bold' : 'bg-white/5 text-gray-300 hover:bg-white/10'
                              }`}
                            >
                              {rate}x
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Fullscreen */}
              <button
                onClick={toggleFullscreen}
                data-tv-focus="true"
                className="p-1.5 sm:p-2 rounded-xl text-gray-300 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                title={isFullscreen ? 'Minimize' : 'Fullscreen'}
              >
                {isFullscreen ? <Minimize className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Maximize className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modern Server Selector Bar */}
      <div className="bg-[#0a0a0a] rounded-2xl p-3 sm:p-4 border border-white/5 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-2">
          <Server className="w-4 h-4 text-red-500" />
          <span className="text-xs sm:text-sm font-bold text-white font-heading">
            {t.servers}:
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {sources.map((src, index) => {
            const isActive = index === activeSourceIndex;
            return (
              <button
                key={index}
                id={`server-btn-${index}`}
                onClick={() => onSelectSource(index)}
                data-tv-focus="true"
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  isActive
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                    : 'bg-[#141414] hover:bg-white/10 text-gray-300 border border-white/5'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${isActive ? 'bg-white' : 'bg-emerald-400'}`} />
                <span>{src.serverName || src.quality || `Server ${index + 1}`}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
