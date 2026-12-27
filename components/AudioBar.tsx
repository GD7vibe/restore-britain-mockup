"use client";

import { Pause, Play } from "lucide-react";
import { useRef, useState } from "react";

export function AudioBar({
  src,
  minutes,
  seconds,
}: {
  src: string;
  minutes: number;
  seconds: number;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const pendingSeek = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      void audio.play();
    } else {
      audio.pause();
    }
  }

  function seek(value: number) {
    const audio = audioRef.current;
    if (!audio) return;
    pendingSeek.current = value;
    if (audio.readyState >= 1) audio.currentTime = value;
    setCurrent(value);
  }

  return (
    <div className="audio-bar">
      <button
        className="audio-play"
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause the summary" : "Play the summary"}
      >
        {playing ? <Pause size={22} aria-hidden /> : <Play size={22} aria-hidden />}
      </button>
      <div className="audio-body">
        <p className="audio-label">
          Listen to the summary (about {minutes} {minutes === 1 ? "minute" : "minutes"})
        </p>
        <audio
          ref={audioRef}
          preload="none"
          src={src}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => {
            setPlaying(false);
            setCurrent(0);
          }}
          onTimeUpdate={(event) => setCurrent(event.currentTarget.currentTime)}
          onLoadedMetadata={(event) => {
            if (pendingSeek.current > 0) {
              event.currentTarget.currentTime = pendingSeek.current;
            }
          }}
        />
        <input
          className="audio-seek"
          type="range"
          min={0}
          max={seconds}
          step={0.1}
          value={Math.min(current, seconds)}
          aria-label="Seek through the summary"
          onChange={(event) => seek(Number(event.target.value))}
        />
        <p className="audio-credit">AI voice narration</p>
      </div>
    </div>
  );
}
