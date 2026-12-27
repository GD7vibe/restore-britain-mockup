"use client";

import { Pause, Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function AudioBar({
  src,
  minutes,
  seconds,
  title,
}: {
  src: string;
  minutes: number;
  seconds: number;
  title: string;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const pendingSeek = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(seconds);
  const [barVisible, setBarVisible] = useState(true);
  const [engaged, setEngaged] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const showMini = engaged && !barVisible && !dismissed;
  const progress = duration > 0 ? Math.min(100, (current / duration) * 100) : 0;

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const update = () => {
      const rect = bar.getBoundingClientRect();
      const headerBottom = Math.ceil(
        document.querySelector(".site-header")?.getBoundingClientRect().bottom ??
          getHeaderHeight(),
      );
      const visible = rect.bottom > headerBottom + 12 && rect.top < window.innerHeight;
      setBarVisible(visible);
      if (visible) {
        setDismissed(false);
      } else if (rect.bottom <= headerBottom) {
        setEngaged(true);
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("mini-player-open", showMini);
    return () => document.body.classList.remove("mini-player-open");
  }, [showMini]);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      setEngaged(true);
      setDismissed(false);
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

  function closeMini() {
    const audio = audioRef.current;
    if (audio && !audio.paused) audio.pause();
    setDismissed(true);
  }

  return (
    <>
      <div className="audio-bar" ref={barRef}>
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
            onPlay={() => {
              setPlaying(true);
              setEngaged(true);
              setDismissed(false);
            }}
            onPause={() => setPlaying(false)}
            onEnded={() => {
              setPlaying(false);
              setCurrent(0);
            }}
            onLoadedMetadata={(event) => {
              const nextDuration = event.currentTarget.duration;
              if (Number.isFinite(nextDuration) && nextDuration > 0) {
                setDuration(nextDuration);
              }
              if (pendingSeek.current > 0) {
                event.currentTarget.currentTime = pendingSeek.current;
              }
            }}
            onTimeUpdate={(event) => setCurrent(event.currentTarget.currentTime)}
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

      {showMini ? (
        <div className="mini-player" role="region" aria-label="Summary player">
          <button
            className="mini-play"
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause the summary" : "Play the summary"}
          >
            {playing ? <Pause size={20} aria-hidden /> : <Play size={20} aria-hidden />}
          </button>
          <p className="mini-title">{title}</p>
          <button
            className="mini-close"
            type="button"
            onClick={closeMini}
            aria-label="Close the player"
          >
            <X size={20} aria-hidden />
          </button>
          <div className="mini-progress" aria-hidden>
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>
      ) : null}
    </>
  );
}

function getHeaderHeight() {
  const raw = getComputedStyle(document.documentElement).getPropertyValue("--header-height");
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) ? parsed : 88;
}
