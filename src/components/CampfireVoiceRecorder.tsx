import React, { useState, useRef } from 'react';
import { westernAudio } from '../services/westernAudio';

interface TranscriptEntry {
  id: string;
  title: string;
  text: string;
  timestamp: string;
  source: 'microphone' | 'upload' | 'sample';
}

export const CampfireVoiceRecorder: React.FC = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [transcripts, setTranscripts] = useState<TranscriptEntry[]>([
    {
      id: 'dispatch-demo',
      title: 'Wyatt’s Night Cattle Log',
      text: '“This is Wyatt Lone-Wolf reporting from the north perimeter of Coyote Draw. The black steer herd is quiet under the stars. Diablo caught scent of a lone coyote around two in the morning, but we turned them back towards the arroyo. All fences hold solid for dawn.”',
      timestamp: 'Today, 2:40 AM',
      source: 'sample',
    },
  ]);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<any>(null);

  // Start microphone recording
  const startRecording = async () => {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          audioChunksRef.current.push(e.data);
        }
      };

      recorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        stream.getTracks().forEach((track) => track.stop());
        await processAudioBlob(audioBlob, 'Microphone Voice Dispatch', 'microphone');
      };

      recorder.start(100);
      setIsRecording(true);
      setRecordingSeconds(0);
      timerRef.current = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
      westernAudio.triggerSoundEffect('spurs');
    } catch (err: any) {
      console.error(err);
      setError('Microphone access was denied or is not supported. You can still upload an audio file or test with sample audio.');
    }
  };

  // Stop microphone recording
  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  };

  // Process blob to base64 and send to /api/gemini/transcribe
  const processAudioBlob = async (blob: Blob, noteTitle: string, sourceType: 'microphone' | 'upload' = 'microphone') => {
    setLoading(true);
    setError(null);

    try {
      const base64String = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const result = reader.result as string | null;
          const base64 = result?.split(',')[1];
          if (!base64) {
            reject(new Error('Failed to encode audio.'));
            return;
          }
          resolve(base64);
        };
        reader.onerror = () => reject(new Error('Failed to read audio file.'));
        reader.readAsDataURL(blob);
      });

      const res = await fetch('/api/gemini/transcribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audioBase64: base64String,
          mimeType: blob.type || 'audio/webm',
          noteTitle,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Transcription failed.');
      }

      const newEntry: TranscriptEntry = {
        id: `disp-${Date.now()}`,
        title: noteTitle,
        text: data.transcription,
        timestamp: data.timestamp || new Date().toLocaleTimeString(),
        source: sourceType,
      };

      setTranscripts((prev) => [newEntry, ...prev]);
      westernAudio.triggerSoundEffect('spurs');
    } catch (err: any) {
      setError(err.message || 'Could not complete transcription.');
    } finally {
      setLoading(false);
    }
  };

  // Handle Audio File Upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    processAudioBlob(file, `Telegram: ${file.name}`, 'upload');
    e.target.value = '';
  };

  // Format seconds mm:ss
  const formatSeconds = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <section id="campfire-voice" className="w-full py-20 bg-[#0e0906] text-[#f5eedf] border-b border-[#382417]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-2 text-xs md:text-sm font-medium text-[#d97706] mb-3 tracking-widest uppercase">
            <span>Powered by Gemini 3.5 Transcribe</span>
            <span aria-hidden="true" className="text-[#8c6b4e]">·</span>
            <span>Campfire Audio Scribe</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight western-header text-[#fffaf0] mb-4 [text-wrap:balance]">
            Campfire Voice Dispatch & Audio Transcription
          </h2>
          <p className="text-base md:text-lg text-[#bfad97] font-light leading-relaxed">
            Record a campfire story, speak a voice telegram for the 7 brothers, or upload an audio file. The Gemini audio transcription model will turn your spoken frontier words into an archival text record.
          </p>
        </div>

        {/* 2-Column Audio Layout: Recorder & Controls vs Transcripts Wall */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          {/* Audio Recorder Controls */}
          <div className="lg:col-span-5 bg-[#17100b] border border-[#3e2718] rounded-2xl p-6 md:p-8 shadow-xl">
            <h3 className="text-xl font-bold western-header text-[#fffaf0] mb-2">
              Speak Into the Ranch Mic
            </h3>
            <p className="text-xs text-[#a89582] mb-6">
              Use your microphone to record cowboy lore, or upload an existing audio file (.mp3, .wav, .webm, .m4a).
            </p>

            {error && (
              <div className="mb-6 p-3 bg-red-950/60 border border-red-800 rounded-lg text-xs text-red-200">
                {error}
              </div>
            )}

            {/* Live Recording Pod */}
            <div className="bg-[#20140d] border border-[#442b1b] rounded-xl p-6 text-center mb-6">
              <div className="w-20 h-20 mx-auto rounded-full bg-[#120a06] border-2 border-[#52331f] flex items-center justify-center mb-4 relative">
                {isRecording && (
                  <div className="absolute inset-0 rounded-full border-2 border-red-500 animate-ping opacity-75" />
                )}
                <span className="text-2xl">{isRecording ? '🎙️' : '📻'}</span>
              </div>

              <div className="text-xl font-mono font-bold text-[#f5eedf] mb-2">
                {isRecording ? formatSeconds(recordingSeconds) : 'Ready to Record'}
              </div>

              <div className="text-xs text-[#9d8975] mb-6">
                {isRecording ? 'Listening to your campfire dispatch...' : 'Click below to begin speaking'}
              </div>

              {isRecording ? (
                <button
                  onClick={stopRecording}
                  className="w-full py-3 px-6 font-bold text-xs md:text-sm text-white bg-red-700 hover:bg-red-600 rounded-lg shadow-lg transition-all western-header"
                >
                  ■ Stop & Transcribe with Gemini
                </button>
              ) : (
                <button
                  onClick={startRecording}
                  disabled={loading}
                  className="w-full py-3 px-6 font-bold text-xs md:text-sm text-[#140b05] bg-gradient-to-r from-[#d97706] to-[#b45309] hover:from-[#f59e0b] hover:to-[#d97706] rounded-lg shadow-lg transition-all western-header"
                >
                  {loading ? 'Transcribing with Gemini 3.5...' : '● Record Campfire Voice Note'}
                </button>
              )}
            </div>

            {/* Audio File Upload Drop Area */}
            <div className="bg-[#1c120c] border border-dashed border-[#472c1c] rounded-xl p-5 text-center">
              <span className="text-xs font-semibold text-[#f5eedf] block mb-1">
                Or Upload an Audio File
              </span>
              <p className="text-[11px] text-[#8c7766] mb-3">
                MP3, WAV, WEBM, M4A recorded from your phone or trail recorder
              </p>
              <label className="inline-block px-4 py-2 text-xs font-semibold bg-[#2a1a11] hover:bg-[#382317] border border-[#54331e] text-[#d97706] rounded-lg cursor-pointer transition-colors">
                Choose Audio File
                <input
                  type="file"
                  accept="audio/*"
                  onChange={handleFileUpload}
                  disabled={loading || isRecording}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Transcripts Wall */}
          <div className="lg:col-span-7 bg-[#17100b] border border-[#3e2718] rounded-2xl p-6 md:p-8 shadow-xl">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#301d12]">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#d97706] font-semibold block">
                  Archive of Spoken Frontier Lore
                </span>
                <h4 className="text-2xl font-bold western-header text-[#fffaf0]">
                  Transcribed Dispatches
                </h4>
              </div>
              <span className="text-xs font-mono text-[#8f7a68] bg-[#20140d] px-3 py-1 rounded border border-[#3b2416]">
                {transcripts.length} Records
              </span>
            </div>

            {loading && (
              <div className="mb-6 p-4 bg-[#24170f] border border-[#d97706]/40 rounded-xl flex items-center gap-3">
                <div className="w-5 h-5 rounded-full border-2 border-amber-600 border-t-amber-300 animate-spin" />
                <div className="text-xs text-[#d8c8b4]">
                  <strong className="text-[#f5eedf] block">Gemini 3.5 Transcribe in Action...</strong>
                  Converting voice audio into written campfire literature.
                </div>
              </div>
            )}

            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
              {transcripts.map((entry) => (
                <div
                  key={entry.id}
                  className="bg-[#20140d] border border-[#382417] rounded-xl p-5 hover:border-[#523320] transition-colors"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="text-sm font-bold western-header text-[#fffaf0]">
                      {entry.title}
                    </div>
                    <span className="text-[11px] text-[#8f7a68] font-mono">{entry.timestamp}</span>
                  </div>
                  <p className="text-xs text-[#cbbdb0] font-light leading-relaxed whitespace-pre-wrap font-serif italic mb-3">
                    {entry.text}
                  </p>
                  <div className="pt-2 border-t border-[#2e1d12] flex items-center justify-between text-[11px] text-[#8f7a68]">
                    <span>Source: {entry.source}</span>
                    <span className="text-[#d97706]">Gemini 3.5 Verified ✓</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
