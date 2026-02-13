import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Activity, Clock, Gauge } from 'lucide-react';

interface PerformancePanelProps {
  videoElement: HTMLVideoElement;
}

interface VideoStats {
  playbackState: string;
  currentTime: string;
  duration: string;
  readyState: string;
  droppedFrames?: number;
  totalFrames?: number;
}

export function PerformancePanel({ videoElement }: PerformancePanelProps) {
  const [stats, setStats] = useState<VideoStats>({
    playbackState: 'Unknown',
    currentTime: '0:00',
    duration: '0:00',
    readyState: 'Loading'
  });

  useEffect(() => {
    let animationFrameId: number;

    const updateStats = () => {
      if (!videoElement) return;

      const formatTime = (seconds: number): string => {
        if (!isFinite(seconds)) return '0:00';
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
      };

      const getReadyStateText = (state: number): string => {
        const states = ['No Data', 'Metadata', 'Current Data', 'Future Data', 'Enough Data'];
        return states[state] || 'Unknown';
      };

      const newStats: VideoStats = {
        playbackState: videoElement.paused ? 'Paused' : 'Playing',
        currentTime: formatTime(videoElement.currentTime),
        duration: formatTime(videoElement.duration),
        readyState: getReadyStateText(videoElement.readyState)
      };

      // Try to get video playback quality metrics (not supported in all browsers)
      try {
        if ('getVideoPlaybackQuality' in videoElement) {
          const quality = (videoElement as any).getVideoPlaybackQuality();
          if (quality) {
            newStats.droppedFrames = quality.droppedVideoFrames || 0;
            newStats.totalFrames = quality.totalVideoFrames || 0;
          }
        }
      } catch (e) {
        // Silently fail if not supported
      }

      setStats(newStats);
      animationFrameId = requestAnimationFrame(updateStats);
    };

    updateStats();

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [videoElement]);

  return (
    <Card className="border-muted/30 bg-card/50">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-display flex items-center gap-2">
          <Activity className="w-4 h-4 text-primary" />
          Performance Monitor
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="space-y-1">
            <div className="text-xs text-muted-foreground flex items-center gap-1">
              <Gauge className="w-3 h-3" />
              Status
            </div>
            <Badge
              variant={stats.playbackState === 'Playing' ? 'default' : 'secondary'}
              className={stats.playbackState === 'Playing' ? 'bg-primary text-primary-foreground' : ''}
            >
              {stats.playbackState}
            </Badge>
          </div>

          <div className="space-y-1">
            <div className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="w-3 h-3" />
              Time
            </div>
            <div className="font-mono text-foreground">
              {stats.currentTime} / {stats.duration}
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-xs text-muted-foreground">Ready State</div>
            <div className="text-foreground">{stats.readyState}</div>
          </div>

          {stats.droppedFrames !== undefined && (
            <div className="space-y-1">
              <div className="text-xs text-muted-foreground">Dropped Frames</div>
              <div className="font-mono text-foreground">
                {stats.droppedFrames}
                {stats.totalFrames && ` / ${stats.totalFrames}`}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
