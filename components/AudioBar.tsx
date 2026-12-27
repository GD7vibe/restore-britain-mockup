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
  const [headingClear, setHeadingClear] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const showMini = revealed && !dismissed;
  const progress = duration > 0 ? Math.min(100, (current / duration) * 100) : 0;
  const remaining = Math.max(0, duration - current);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    let observer: IntersectionObserver | null = null;
    let outOfView = false;

    const connect = () => {
      observer?.disconnect();
      const headerHeight = Math.ceil(
        document.querySelector(".site-header")?.getBoundingClientRect().height ?? 88,
      );
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[entries.length - 1];
          if (!entry) return;
          const ratio = entry.intersectionRatio;
          // Hysteresis: leave only once the bar is mostly gone, and return
          // only once a good portion of it is back under the header.
          if (!outOfView && ratio <= 0.12) {
            outOfView = true;
            setBarVisible(false);
          } else if (outOfView && ratio >= 0.48) {
            outOfView = false;
            setBarVisible(true);
            setDismissed(false);
          }
        },
        {
          threshold: [0, 0.12, 0.48, 1],
          rootMargin: `-${headerHeight}px 0px 0px 0px`,
        },
      );
      observer.observe(bar);
    };

    connect();
    window.addEventListener("resize", connect);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", connect);
    };
  }, []);

  useEffect(() => {
    const bar = barRef.current;
    let sibling = bar?.nextElementSibling ?? null;
    while (sibling && !sibling.matches("article.layer")) sibling = sibling.nextElementSibling;
    const heading = sibling?.querySelector("h2");
    if (!heading) return;

    let observer: IntersectionObserver | null = null;

    const connect = () => {
      observer?.disconnect();
      const headerHeight = Math.ceil(
        document.querySelector(".site-header")?.getBoundingClientRect().height ?? 88,
      );
      const player = document.querySelector(".mini-player");
      const playerHeight = player instanceof HTMLElement ? player.offsetHeight : 78;
      // The resting player sits 10px under the header. Treat that band as
      // occupied so the summary heading is clear before the player appears.
      const occupiedTop = headerHeight + 10;
      const occupiedBottom = occupiedTop + playerHeight;
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[entries.length - 1];
          if (!entry) return;
          setHeadingClear(!entry.isIntersecting);
        },
        {
          threshold: 0,
          rootMargin: `-${occupiedTop}px 0px -${Math.max(0, window.innerHeight - occupiedBottom)}px 0px`,
        },
      );
      observer.observe(heading);
    };

    connect();
    window.addEventListener("resize", connect);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", connect);
    };
  }, []);

  useEffect(() => {
    if (barVisible) {
      setRevealed(false);
      return;
    }
    if (engaged && headingClear) setRevealed(true);
  }, [barVisible, engaged, headingClear]);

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

      <div
        className={showMini ? "mini-player show" : "mini-player"}
        role="region"
        aria-label="Summary player"
        aria-hidden={!showMini}
        inert={!showMini}
      >
        <div className="mini-row">
          <button
            className="mini-play"
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause the summary" : "Play the summary"}
          >
            {playing ? <Pause size={20} aria-hidden /> : <Play size={20} aria-hidden />}
          </button>
          <div className="mini-copy">
            <p className="mini-title">{title}</p>
            <p className="mini-time">
              <span>{formatClock(current)}</span>
              <span aria-hidden="true"> / </span>
              <span>−{formatClock(remaining)}</span>
            </p>
          </div>
          <button
            className="mini-close"
            type="button"
            onClick={closeMini}
            aria-label="Close the player"
          >
            <X size={20} aria-hidden />
          </button>
        </div>
        <div className="mini-progress" aria-hidden>
          <span style={{ width: `${progress}%` }} />
        </div>
      </div>
    </>
  );
}

function formatClock(totalSeconds: number) {
  const whole = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(whole / 60);
  const seconds = whole % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}
