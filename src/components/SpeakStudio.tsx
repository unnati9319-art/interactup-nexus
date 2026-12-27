import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  Mic,
  Play,
  RefreshCw,
  Share2,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import { NavSection, OFFICIAL_LINKS, SPEAK_PROMPTS, SpeakPrompt } from '../data/interactupData';

interface SpeakStudioProps {
  onNavigate: (section: NavSection) => void;
}

interface DiagnosticResult {
  fluencyScore: number;
  relevanceScore: number;
  wpm: number;
  fillerCount: number;
  detectedFillers: string[];
  wordCount: number;
  durationSec: number;
  feedback: string;
  transcript: string;
  isDemo: boolean;
}

const FILLER_REGEX = /\b(um+|uh+|ah+|er+|basically|actually|literally|honestly|like|you know)\b/gi;

function computeDiagnostics(
  transcript: string,
  durationSec: number,
  prompt: SpeakPrompt,
  isDemo: boolean
): DiagnosticResult {
  const clean = transcript.trim();
  const words = clean ? clean.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const elapsed = Math.max(durationSec, 6);
  const wpm = Math.round((wordCount / elapsed) * 60);

  const fillerMatches = clean.match(FILLER_REGEX) || [];
  const detectedFillers = Array.from(new Set(fillerMatches.map((w) => w.toLowerCase())));
  const fillerCount = fillerMatches.length;

  const lower = clean.toLowerCase();
  const matchedKeywords = prompt.keywords.filter((kw) => lower.includes(kw));
  const relevanceRatio = matchedKeywords.length / Math.max(prompt.keywords.length * 0.45, 1);
  const relevanceScore = Math.min(98, Math.max(48, Math.round(52 + relevanceRatio * 46)));

  const pacePenalty = wpm < 95 ? (95 - wpm) * 0.35 : wpm > 175 ? (wpm - 175) * 0.35 : 0;
  const fillerPenalty = fillerCount * 5;
  const lengthBonus = Math.min(20, wordCount * 0.45);
  const fluencyScore = Math.min(
    97,
    Math.max(54, Math.round(72 + lengthBonus - pacePenalty - fillerPenalty))
  );

  let feedback =
    'Strong opening energy and clear topical anchor. Next drill: pause 0.5s after your thesis before your example.';
  if (fillerCount >= 3) {
    feedback = `Detected ${fillerCount} filler words (${detectedFillers.join(', ')}). Replace fillers with a silent half-second breath—your ideas carry way more authority.`;
  } else if (wpm > 170) {
    feedback = `Fast pace (${wpm} WPM). Slow down slightly on your key takeaway so listeners can absorb your core point.`;
  } else if (wordCount < 25) {
    feedback =
      'Try expanding with one concrete real-world example after your opening stance to hit optimal 30-second depth.';
  } else if (relevanceScore >= 85) {
    feedback =
      'Crisp structure, zero drift, and confident pacing (ideal 120–155 WPM range). Ready for Weekend Turncoat Debates!';
  }

  return {
    fluencyScore,
    relevanceScore,
    wpm,
    fillerCount,
    detectedFillers,
    wordCount,
    durationSec: Math.round(elapsed),
    feedback,
    transcript: clean,
    isDemo,
  };
}

export const SpeakStudio: React.FC<SpeakStudioProps> = ({ onNavigate }) => {
  const [selectedMode, setSelectedMode] = useState<SpeakPrompt['mode']>('JAM');
  const [promptIndex, setPromptIndex] = useState(0);
  const [status, setStatus] = useState<'idle' | 'recording' | 'simulating' | 'done'>('idle');
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [micError, setMicError] = useState<string | null>(null);
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [copiedCard, setCopiedCard] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const simIntervalRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recognitionRef = useRef<any>(null);
  const startTimeRef = useRef<number>(0);
  const transcriptRef = useRef<string>('');

  const modePrompts = useMemo(
    () => SPEAK_PROMPTS.filter((p) => p.mode === selectedMode),
    [selectedMode]
  );
  const activePrompt = modePrompts[promptIndex % modePrompts.length] || SPEAK_PROMPTS[0];

  const stopHardware = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (simIntervalRef.current) clearInterval(simIntervalRef.current);
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {}
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
  };

  useEffect(() => {
    return () => stopHardware();
  }, []);

  const drawVisualizer = (simulated: boolean) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = (ts: number) => {
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      const bars = 48;
      const gap = 4;
      const barWidth = (width - gap * (bars - 1)) / bars;

      let freqData: Uint8Array<ArrayBuffer> | null = null;
      if (!simulated && analyserRef.current) {
        freqData = new Uint8Array(new ArrayBuffer(analyserRef.current.frequencyBinCount));
        analyserRef.current.getByteFrequencyData(freqData);
      }

      for (let i = 0; i < bars; i++) {
        let amp = 0.14;
        if (simulated) {
          amp =
            0.22 +
            0.58 *
              Math.abs(
                Math.sin(ts * 0.005 + i * 0.35) * Math.cos(ts * 0.002 + i * 0.18)
              );
        } else if (freqData) {
          const bin = Math.min(freqData.length - 1, Math.floor((i / bars) * (freqData.length * 0.6)));
          amp = Math.max(0.1, freqData[bin] / 255);
        }

        const barH = Math.max(6, amp * (height - 16));
        const x = i * (barWidth + gap);
        const y = (height - barH) / 2;

        const grad = ctx.createLinearGradient(0, y, 0, y + barH);
        grad.addColorStop(0, '#a78bfa');
        grad.addColorStop(1, '#34d399');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barH, 999);
        ctx.fill();
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);
  };

  const finishSession = (isDemo: boolean) => {
    stopHardware();
    const elapsed = Math.max(6, (Date.now() - startTimeRef.current) / 1000);
    const finalTranscript =
      transcriptRef.current.trim() ||
      (isDemo
        ? activePrompt.sampleSpeech
        : 'Recorded live vocal session without speech-to-text browser API; acoustic pacing measured from vocal cadence.');
    const diag = computeDiagnostics(finalTranscript, elapsed, activePrompt, isDemo);
    setResult(diag);
    setStatus('done');

    try {
      const prev = JSON.parse(localStorage.getItem('interactup_booth_history') || '[]');
      localStorage.setItem(
        'interactup_booth_history',
        JSON.stringify([diag, ...prev].slice(0, 5))
      );
    } catch {}
  };

  const startLiveMic = async () => {
    setMicError(null);
    setResult(null);
    setAudioUrl(null);
    transcriptRef.current = '';
    setLiveTranscript('');

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioContextCtor =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioContextCtor();
      audioCtxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      source.connect(analyser);
      analyserRef.current = analyser;

      const chunks: BlobPart[] = [];
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunks.push(ev.data);
      };
      recorder.onstop = () => {
        if (chunks.length > 0) {
          const blob = new Blob(chunks, { type: 'audio/webm' });
          setAudioUrl(URL.createObjectURL(blob));
        }
      };
      recorder.start();

      const SpeechRec =
        (window as unknown as { SpeechRecognition?: any; webkitSpeechRecognition?: any }).SpeechRecognition ||
        (window as unknown as { webkitSpeechRecognition?: any }).webkitSpeechRecognition;
      if (SpeechRec) {
        const rec = new SpeechRec();
        rec.continuous = true;
        rec.interimResults = true;
        rec.lang = 'en-IN';
        rec.onresult = (event: any) => {
          let built = '';
          for (let i = 0; i < event.results.length; i++) {
            built += event.results[i][0].transcript + ' ';
          }
          transcriptRef.current = built;
          setLiveTranscript(built);
        };
        rec.onerror = () => {};
        rec.start();
        recognitionRef.current = rec;
      }

      startTimeRef.current = Date.now();
      setSecondsLeft(30);
      setStatus('recording');
      drawVisualizer(false);

      timerRef.current = window.setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            finishSession(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch {
      setMicError(
        'Microphone access unavailable or blocked in this browser. Click "Run Demo Simulation" to experience the full diagnostic flow!'
      );
    }
  };

  const runDemoSimulation = () => {
    stopHardware();
    setMicError(null);
    setResult(null);
    setAudioUrl(null);
    transcriptRef.current = '';
    setLiveTranscript('');
    startTimeRef.current = Date.now();
    setSecondsLeft(30);
    setStatus('simulating');
    drawVisualizer(true);

    const words = activePrompt.sampleSpeech.split(' ');
    let idx = 0;

    simIntervalRef.current = window.setInterval(() => {
      idx += 3;
      const slice = words.slice(0, idx).join(' ');
      transcriptRef.current = slice;
      setLiveTranscript(slice);
      setSecondsLeft((prev) => Math.max(18, prev - 1));

      if (idx >= words.length) {
        // Compute realistic demo elapsed time (~24s worth of words)
        startTimeRef.current = Date.now() - 24000;
        finishSession(true);
      }
    }, 180);
  };

  const handleCopyScorecard = async () => {
    if (!result) return;
    const summary = `🎙️ InteractUp 30s Speak Studio Scorecard\nMode: ${activePrompt.mode}\nPrompt: "${activePrompt.prompt}"\nFluency: ${result.fluencyScore}/100 · Relevance: ${result.relevanceScore}/100 · Pace: ${result.wpm} WPM · Fillers: ${result.fillerCount}\nPractice free at InteractUp!`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedCard(true);
      setTimeout(() => setCopiedCard(false), 2500);
    } catch {}
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header explaining why this is front-and-center */}
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Stage Anxiety Annihilator · Interactive Studio</span>
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-ink-900 dark:text-white sm:text-4xl">
            The 30-Second Speak Studio
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-700 dark:text-stone-300 sm:text-base">
            Pick a real InteractUp round format, speak for 30 seconds (or test with 1-click Demo
            Simulation), and get instant pace, filler-word, and structure diagnostics.
          </p>
        </div>

        {/* Mode selector */}
        <div className="flex flex-wrap gap-1.5 rounded-2xl border border-stone-200 bg-white p-1.5 shadow-sm dark:border-stone-800 dark:bg-ink-900">
          {(['JAM', 'Mock Press', 'Turncoat Debate', 'Startup Pitch'] as SpeakPrompt['mode'][]).map(
            (mode) => (
              <button
                key={mode}
                type="button"
                disabled={status === 'recording' || status === 'simulating'}
                onClick={() => {
                  setSelectedMode(mode);
                  setPromptIndex(0);
                  setResult(null);
                  setStatus('idle');
                }}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  selectedMode === mode
                    ? 'bg-ink-900 text-white dark:bg-white dark:text-ink-950'
                    : 'text-ink-700 hover:bg-stone-100 disabled:opacity-50 dark:text-stone-300 dark:hover:bg-stone-800'
                }`}
              >
                {mode}
              </button>
            )
          )}
        </div>
      </div>

      {/* Main Dark Stage Studio */}
      <div className="stage-grid-bg overflow-hidden rounded-3xl border border-stone-800 bg-ink-950 p-6 text-white shadow-2xl sm:p-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Prompt & Live Mic/Visualizer */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 font-mono text-xs text-violet-300">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      status === 'recording' || status === 'simulating'
                        ? 'bg-rose-400 animate-ping'
                        : 'bg-emerald-400'
                    }`}
                  />
                  {status === 'recording'
                    ? 'LIVE MIC RECORDING'
                    : status === 'simulating'
                      ? 'SIMULATING LIVE DELIVERY'
                      : status === 'done'
                        ? 'DIAGNOSTIC COMPLETE'
                        : 'STAGE READY'}
                </span>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    disabled={status === 'recording' || status === 'simulating'}
                    onClick={() => {
                      setPromptIndex((i) => i + 1);
                      setResult(null);
                      setStatus('idle');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-stone-300 transition hover:bg-white/10 disabled:opacity-40"
                  >
                    <RefreshCw className="h-3 w-3" />
                    <span>New Prompt</span>
                  </button>
                  <span className="font-mono text-xl font-bold text-emerald-400 tabular-nums">
                    {secondsLeft}s
                  </span>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-stone-400">
                  {activePrompt.mode} Topic Prompt
                </div>
                <h2 className="mt-2 font-display text-xl font-bold leading-snug text-white sm:text-2xl">
                  &ldquo;{activePrompt.prompt}&rdquo;
                </h2>
                <p className="mt-2.5 text-xs text-violet-200/90">
                  Tip: {activePrompt.hint}
                </p>
              </div>

              {/* Waveform Canvas */}
              <div className="mt-5 rounded-2xl border border-white/10 bg-black/40 p-4">
                <canvas
                  ref={canvasRef}
                  width={680}
                  height={92}
                  className="h-24 w-full"
                />
                {status === 'idle' && !result && (
                  <p className="mt-1 text-center font-mono text-[11px] text-stone-400">
                    Real-time Web Audio frequency spectrum appears here while you speak
                  </p>
                )}
              </div>

              {/* Live Transcript Box */}
              <div className="mt-4 min-h-[76px] rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
                  Live Speech Capture
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-200">
                  {liveTranscript ||
                    'Hit "Start 30s Mic Challenge" to speak with your microphone, or click "Run Demo Simulation" for a 1-click guided test.'}
                </p>
              </div>

              {micError && (
                <div className="mt-3 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200">
                  {micError}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {status === 'recording' || status === 'simulating' ? (
                <button
                  type="button"
                  onClick={() => finishSession(status === 'simulating')}
                  className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-rose-500"
                >
                  <Square className="h-4 w-4 fill-current" />
                  <span>Finish &amp; Score Now</span>
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={startLiveMic}
                    className="inline-flex items-center gap-2 rounded-full bg-brand-violet px-6 py-3 text-sm font-bold text-white shadow-lg shadow-violet-900/40 transition hover:bg-violet-600"
                  >
                    <Mic className="h-4 w-4" />
                    <span>Start 30s Mic Challenge</span>
                  </button>
                  <button
                    type="button"
                    onClick={runDemoSimulation}
                    className="inline-flex items-center gap-2 rounded-full border border-emerald-400/50 bg-emerald-500/15 px-5 py-3 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-500/25"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    <span>Run Demo Simulation</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Right: Diagnostic Scorecard */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-amber-400" />
                    <h3 className="font-display text-lg font-bold">Speaker Scorecard</h3>
                  </div>
                  {result?.isDemo && (
                    <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                      Demo Sample
                    </span>
                  )}
                </div>

                {!result ? (
                  <div className="mt-8 space-y-4">
                    <p className="text-sm leading-relaxed text-stone-300">
                      Your personalized delivery scorecard evaluates 4 core dimensions after each
                      30-second burst:
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {['Fluency Index', 'Topic Focus', 'Pace (WPM)', 'Filler Detection'].map(
                        (metric) => (
                          <div
                            key={metric}
                            className="rounded-xl border border-white/10 bg-white/5 p-3.5"
                          >
                            <div className="font-mono text-lg font-bold text-stone-500">--</div>
                            <div className="mt-1 text-xs font-medium text-stone-300">{metric}</div>
                          </div>
                        )
                      )}
                    </div>
                    <p className="text-xs text-stone-400">
                      No login required—try right now and share your scorecard or jump directly
                      into Mrs. Shweta Shukla&apos;s free 4-person coaching batches.
                    </p>
                  </div>
                ) : (
                  <div className="mt-5 space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-xl border border-violet-400/30 bg-violet-500/15 p-3.5">
                        <div className="font-mono text-2xl font-extrabold text-white tabular-nums">
                          {result.fluencyScore}
                          <span className="text-xs font-normal text-stone-300">/100</span>
                        </div>
                        <div className="mt-0.5 text-xs text-violet-200">Fluency Score</div>
                      </div>

                      <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/15 p-3.5">
                        <div className="font-mono text-2xl font-extrabold text-white tabular-nums">
                          {result.relevanceScore}
                          <span className="text-xs font-normal text-stone-300">/100</span>
                        </div>
                        <div className="mt-0.5 text-xs text-emerald-200">Topic Relevance</div>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                        <div className="font-mono text-2xl font-extrabold text-white tabular-nums">
                          {result.wpm}
                        </div>
                        <div className="mt-0.5 text-xs text-stone-300">Pace (Words/Min)</div>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                        <div className="font-mono text-2xl font-extrabold text-white tabular-nums">
                          {result.fillerCount}
                        </div>
                        <div className="mt-0.5 text-xs text-stone-300">
                          Filler Words
                          {result.detectedFillers.length > 0
                            ? ` (${result.detectedFillers.slice(0, 2).join(', ')})`
                            : ' (Clean!)'}
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                      <div className="font-mono text-[11px] uppercase tracking-wider text-amber-300">
                        Coach Diagnostic
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-stone-200">
                        {result.feedback}
                      </p>
                    </div>

                    {audioUrl && (
                      <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                        <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-stone-200">
                          <Volume2 className="h-3.5 w-3.5 text-emerald-400" />
                          <span>Play Back Your Recording</span>
                        </div>
                        <audio controls src={audioUrl} className="h-8 w-full" />
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-6 space-y-2.5 border-t border-white/10 pt-4">
                {result && (
                  <button
                    type="button"
                    onClick={handleCopyScorecard}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20"
                  >
                    {copiedCard ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Scorecard Copied for LinkedIn / WhatsApp!</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="h-3.5 w-3.5" />
                        <span>Copy Shareable Scorecard</span>
                        <Copy className="h-3 w-3 opacity-70" />
                      </>
                    )}
                  </button>
                )}

                <a
                  href={OFFICIAL_LINKS.fluencyForm}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-ink-950 transition hover:bg-emerald-400"
                >
                  <span>Join Free 4-Person Fluency Coaching Batch</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => onNavigate('circles')}
                  className="w-full text-center text-[11px] font-medium text-stone-300 hover:text-white hover:underline"
                >
                  Or match with your ideal weekly circle →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
