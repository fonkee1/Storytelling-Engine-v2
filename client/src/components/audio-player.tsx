import { useState, useEffect } from "react";
import { Play, Pause, SkipBack, SkipForward, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AudioPlayerProps {
  track: string;
}

export default function AudioPlayer({ track }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [bars, setBars] = useState<number[]>([]);
  
  // Get music URL based on the track name
  const getMusicUrl = (trackName: string) => {
    // Map track names to YouTube embed URLs (these are sample URLs)
    const trackMap: Record<string, string> = {
      "Angelic Lullaby": "https://www.youtube.com/embed/6iDjmTHds7k",
      "Mary's Hymn": "https://www.youtube.com/embed/F5qh8S0hJZY",
      "Guardian's Watch": "https://www.youtube.com/embed/YZHJMEjKuUo",
      "Peaceful Prayer": "https://www.youtube.com/embed/nP7YcIasscQ",
      "Saint's Melody": "https://www.youtube.com/embed/3UnV0HCXsqk"
    };
    
    return trackMap[trackName] || trackMap["Peaceful Prayer"];
  };
  
  // Generate the visualizer bars
  useEffect(() => {
    const generateBars = () => {
      const totalBars = 30;
      const newBars: number[] = [];
      
      for (let i = 0; i < totalBars; i++) {
        // Generate random heights between 5 and 40px
        newBars.push(Math.floor(Math.random() * 36) + 5);
      }
      
      setBars(newBars);
    };
    
    generateBars();
    
    // Start animation if playing
    let interval: NodeJS.Timeout;
    
    if (isPlaying) {
      // Update bar heights periodically to simulate audio visualization
      interval = setInterval(() => {
        setBars(prevBars => 
          prevBars.map(() => Math.floor(Math.random() * 36) + 5)
        );
      }, 300);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, track]);
  
  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };
  
  return (
    <div className="audio-player">
      <div className="visualizer">
        {bars.map((height, index) => (
          <div 
            key={index}
            className="bar" 
            style={{ 
              height: `${height}px`,
              opacity: isPlaying ? 1 : 0.3,
              transition: "height 0.2s ease"
            }}
          ></div>
        ))}
      </div>
      <div className="audio-controls">
        <Button 
          variant="ghost" 
          size="icon" 
          className="text-primary-violet mr-4"
          onClick={togglePlay}
        >
          {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
        </Button>
        <div className="flex-1">
          <p className="text-sm font-medium text-primary-violet">{track}</p>
          <p className="text-xs text-primary-violet opacity-70">Catholic Children's Music</p>
        </div>
        <div className="flex items-center">
          <Button variant="ghost" size="icon" className="text-primary-violet mx-2">
            <SkipBack className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="text-primary-violet mx-2">
            <SkipForward className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="text-primary-violet mx-2 hidden sm:flex">
            <Volume2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
      
      {/* Hidden iframe for actual music (would be visible/used in a production app) */}
      {isPlaying && (
        <iframe 
          src={getMusicUrl(track)} 
          style={{ display: 'none' }}
          allow="autoplay"
          title={track}
        ></iframe>
      )}
    </div>
  );
}
