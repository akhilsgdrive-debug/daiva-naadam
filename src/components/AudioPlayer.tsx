import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Repeat2, Shuffle, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import type { ContentItem } from '../types';

export function AudioPlayer({ tracks }: { tracks: ContentItem[] }) {
  const playable = tracks.filter(track => Boolean(track.audioUrl));
  const { language, text } = useLanguage();
  const audio = useRef<HTMLAudioElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [repeat, setRepeat] = useState(false);
  if (!playable.length) return <div className="notice"><MusicNote /> <div><strong>{text('ఆడియో ఇంకా అందుబాటులో లేదు', 'Audio is not available yet')}</strong><p>{text('లైసెన్స్ పొందిన లేదా స్వంత ఆడియో ఫైళ్లు జోడించినప్పుడు మాత్రమే ప్లేయర్ సక్రియమవుతుంది.', 'The player activates only after licensed or owned audio files are added.')}</p></div></div>;
  const track = playable[index];

  useEffect(() => { setPlaying(false); setProgress(0); audio.current?.load(); }, [index]);
  const toggle = async () => { if (!audio.current) return; if (playing) audio.current.pause(); else await audio.current.play(); setPlaying(!playing); };
  const move = (delta: number) => setIndex(value => (value + delta + playable.length) % playable.length);
  return <div className="audio-player">
    <audio ref={audio} src={track.audioUrl} onTimeUpdate={event => setProgress(event.currentTarget.currentTime / (event.currentTarget.duration || 1) * 100)} onEnded={() => repeat ? void audio.current?.play() : move(1)} />
    <div><span className="eyebrow">{text('ఇప్పుడు వినిపిస్తోంది', 'Now playing')}</span><strong>{language === 'te' ? track.titleTe : track.titleEn}</strong><small>{track.artist || text('దైవనాదం ఆడియో', 'Daiva Naadam Audio')}</small></div>
    <div className="player-main"><button className="icon-button" title={text('షఫుల్', 'Shuffle')}><Shuffle size={17} /></button><button className="icon-button" onClick={() => move(-1)} title={text('మునుపటి', 'Previous')}><SkipBack /></button><button className="play-button" onClick={toggle}>{playing ? <Pause /> : <Play />}</button><button className="icon-button" onClick={() => move(1)} title={text('తర్వాతి', 'Next')}><SkipForward /></button><button className={`icon-button ${repeat ? 'active' : ''}`} onClick={() => setRepeat(!repeat)} title={text('మళ్ళీ', 'Repeat')}><Repeat2 size={17} /></button></div>
    <input aria-label={text('ఆడియో ప్రోగ్రెస్', 'Audio progress')} type="range" min="0" max="100" value={progress} onChange={event => { if (audio.current) audio.current.currentTime = Number(event.target.value) / 100 * audio.current.duration; }} />
    <label className="volume"><Volume2 size={17} /><input aria-label={text('వాల్యూమ్', 'Volume')} type="range" min="0" max="1" step="0.05" defaultValue="1" onChange={event => { if (audio.current) audio.current.volume = Number(event.target.value); }} /></label>
  </div>;
}
function MusicNote() { return <Music2Icon />; }
function Music2Icon() { return <span className="notice-icon" aria-hidden="true">♪</span>; }
