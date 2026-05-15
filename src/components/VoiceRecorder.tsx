'use client';

import { useState, useRef } from 'react';
import { Mic, Square, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { voiceToTextNoteCreation } from '@/ai/flows/voice-to-text-note-creation';

export default function VoiceRecorder({ onTranscribed }: { onTranscribed: (text: string) => void }) {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = async () => {
          const base64Audio = reader.result as string;
          setIsProcessing(true);
          try {
            const response = await voiceToTextNoteCreation({ audioDataUri: base64Audio });
            onTranscribed(response.transcribedText);
          } catch (error) {
            console.error('Transcription error:', error);
          } finally {
            setIsProcessing(false);
          }
        };
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error('Failed to start recording', err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  return (
    <div className="flex flex-col items-center p-6 space-y-4">
      {isProcessing ? (
        <div className="flex flex-col items-center space-y-2">
          <Loader2 className="w-12 h-12 text-primary animate-spin" />
          <p className="text-sm font-medium">Processing Speech...</p>
        </div>
      ) : isRecording ? (
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            <div className="absolute inset-0 bg-red-500/20 rounded-full animate-ping" />
            <Button 
              size="icon" 
              variant="destructive" 
              className="h-16 w-16 rounded-full relative z-10" 
              onClick={stopRecording}
            >
              <Square className="w-6 h-6" />
            </Button>
          </div>
          <p className="text-sm font-medium animate-pulse text-destructive">Recording...</p>
        </div>
      ) : (
        <div className="flex flex-col items-center space-y-4">
          <Button 
            size="icon" 
            className="h-16 w-16 rounded-full shadow-lg shadow-primary/25" 
            onClick={startRecording}
          >
            <Mic className="w-6 h-6" />
          </Button>
          <p className="text-sm font-medium text-muted-foreground">Tap to Speak</p>
        </div>
      )}
    </div>
  );
}