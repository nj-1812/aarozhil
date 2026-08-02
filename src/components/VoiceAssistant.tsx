import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { t } from '../data/translations';
import { getLanguageInfo } from '../data/languages';
import { VoiceCommandParseResult } from '../types';
import { Mic, MicOff, Volume2, Sparkles, Check, AlertTriangle, X, Play, RefreshCw, Send } from 'lucide-react';

export const VoiceAssistant: React.FC = () => {
  const {
    isVoiceOpen,
    setIsVoiceOpen,
    language,
    currentRoute,
    setCurrentRoute,
    venture,
    currentBusiness,
    addProduct,
    recordExpense,
    addCustomer,
    bookAppointment,
    setIsFashionScanOpen,
  } = useApp();

  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [parseResult, setParseResult] = useState<VoiceCommandParseResult | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [confirmStep, setConfirmStep] = useState(false);

  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (isVoiceOpen) {
      startSpeechRecognition();
    } else {
      stopSpeechRecognition();
      setParseResult(null);
      setTranscript('');
      setConfirmStep(false);
    }
  }, [isVoiceOpen]);

  const startSpeechRecognition = () => {
    setErrorMessage('');
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setErrorMessage('Browser SpeechRecognition not supported in this browser tab. Please type your command below.');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;

      const langInfo = getLanguageInfo(language);
      recognition.lang = langInfo.speechCode || 'en-IN';

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        let currentText = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          currentText += event.results[i][0].transcript;
        }
        setTranscript(currentText);
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech error:', event.error);
        setIsListening(false);
        if (event.error !== 'no-speech') {
          setErrorMessage(`Mic error: ${event.error}. You can edit text manually.`);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err: any) {
      console.error(err);
      setIsListening(false);
      setErrorMessage('Could not initialize microphone permissions.');
    }
  };

  const stopSpeechRecognition = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
    }
    setIsListening(false);
  };

  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = getLanguageInfo(language).speechCode || 'en-IN';
    window.speechSynthesis.speak(utterance);
  };

  const processVoiceCommand = async () => {
    if (!transcript.trim()) return;

    setIsProcessing(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/ai/voice-command', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transcript,
          currentRoute,
          venture,
          businessId: currentBusiness.id,
          language,
        }),
      });

      const json = await res.json();
      if (json.success && json.result) {
        setParseResult(json.result);
        if (json.result.responseSpeech) {
          speakText(json.result.responseSpeech);
        }

        if (json.result.confirmationRequired) {
          setConfirmStep(true);
        } else {
          executeCommand(json.result);
        }
      }
    } catch (err) {
      console.error(err);
      setErrorMessage('Error processing AI voice command.');
    } finally {
      setIsProcessing(false);
    }
  };

  const executeCommand = async (result: VoiceCommandParseResult) => {
    if (!result) return;

    switch (result.intent) {
      case 'navigate':
        if (result.targetRoute) {
          setCurrentRoute(result.targetRoute);
        }
        setIsVoiceOpen(false);
        break;

      case 'add_product':
        await addProduct({
          name: result.data?.name || transcript,
          price: result.data?.price || 150,
          stockQty: result.data?.qty || 10,
          category: 'Voice Entry',
        });
        setCurrentRoute('inventory');
        setIsVoiceOpen(false);
        break;

      case 'record_expense':
        await recordExpense({
          description: result.data?.name || transcript,
          amount: result.data?.amount || 500,
          category: 'Voice Expense',
        });
        setCurrentRoute('reports');
        setIsVoiceOpen(false);
        break;

      case 'add_customer':
        await addCustomer({
          name: result.data?.customerName || 'New Customer',
          phone: result.data?.phone || '9876543210',
        });
        setCurrentRoute('customers');
        setIsVoiceOpen(false);
        break;

      case 'book_appointment':
        await bookAppointment({
          customerName: result.data?.customerName || 'Guest',
          serviceName: result.data?.name || 'Service Booking',
          date: result.data?.date || new Date().toISOString().split('T')[0],
        });
        setCurrentRoute('appointments');
        setIsVoiceOpen(false);
        break;

      case 'ai_action':
        if (transcript.toLowerCase().includes('fashion scan')) {
          setIsVoiceOpen(false);
          setIsFashionScanOpen(true);
        } else {
          setCurrentRoute('marketing');
          setIsVoiceOpen(false);
        }
        break;

      case 'query_sales':
        setCurrentRoute('sales');
        setIsVoiceOpen(false);
        break;

      case 'query_stock':
        setCurrentRoute('inventory');
        setIsVoiceOpen(false);
        break;

      case 'query_dues':
        setCurrentRoute('customers');
        setIsVoiceOpen(false);
        break;

      default:
        setIsVoiceOpen(false);
        break;
    }
  };

  if (!isVoiceOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in">
      <div className="w-full max-w-lg bg-slate-900 border border-purple-500/30 rounded-2xl p-6 shadow-2xl relative text-white">
        {/* Close button */}
        <button
          onClick={() => setIsVoiceOpen(false)}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-purple-600 to-pink-600 flex items-center justify-center shadow-lg shadow-purple-500/30">
            <Mic className={`w-6 h-6 text-white ${isListening ? 'animate-bounce' : ''}`} />
          </div>
          <div>
            <h3 className="text-lg font-bold flex items-center gap-2">
              {t('action.voice', language)}
              <Sparkles className="w-4 h-4 text-purple-400" />
            </h3>
            <p className="text-xs text-slate-400">
              Voice-first MSME assistant • Context: <span className="text-purple-300 font-semibold capitalize">{venture}</span>
            </p>
          </div>
        </div>

        {/* Pulsing Mic Visualizer */}
        <div className="flex flex-col items-center justify-center my-6 py-4 bg-slate-950/60 rounded-xl border border-slate-800">
          <button
            onClick={isListening ? stopSpeechRecognition : startSpeechRecognition}
            className={`w-20 h-20 rounded-full flex items-center justify-center transition-all ${
              isListening
                ? 'bg-red-500 text-white shadow-xl shadow-red-500/50 scale-110 animate-pulse'
                : 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-600/30'
            }`}
          >
            {isListening ? <Mic className="w-8 h-8" /> : <MicOff className="w-8 h-8" />}
          </button>
          <p className="mt-3 text-xs font-medium text-slate-300">
            {isListening ? t('voice.listening', language) : 'Tap mic to start speaking'}
          </p>
        </div>

        {/* Live / Editable Transcript */}
        <div className="mb-4">
          <label className="block text-xs font-semibold text-slate-400 mb-1">
            {t('voice.transcript', language)}
          </label>
          <div className="relative">
            <textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="e.g. Add product Organic Milk 20 units priced at ₹68"
              rows={3}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-purple-500"
            />
            {transcript && (
              <button
                onClick={() => setTranscript('')}
                className="absolute right-2 top-2 text-xs text-slate-500 hover:text-slate-300 p-1"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {errorMessage && (
          <div className="mb-4 p-3 bg-red-950/50 border border-red-800/60 text-red-300 text-xs rounded-lg flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Confirmation Step */}
        {confirmStep && parseResult && (
          <div className="mb-4 p-4 bg-purple-950/40 border border-purple-500/40 rounded-xl">
            <div className="flex items-center gap-2 text-amber-300 text-xs font-semibold mb-2">
              <AlertTriangle className="w-4 h-4" />
              <span>Confirmation Required</span>
            </div>
            <p className="text-xs text-slate-200 mb-3">
              {parseResult.confirmationPrompt || `Execute action for "${transcript}"?`}
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => executeCommand(parseResult)}
                className="flex-1 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                Approve & Execute
              </button>
              <button
                onClick={() => setConfirmStep(false)}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* AI Parse Feedback preview */}
        {parseResult && !confirmStep && (
          <div className="mb-4 p-3 bg-slate-950 border border-purple-500/30 rounded-xl text-xs space-y-1">
            <div className="text-purple-300 font-semibold flex items-center justify-between">
              <span>Detected Intent: <span className="capitalize">{parseResult.intent}</span></span>
              <Volume2
                className="w-4 h-4 text-slate-400 hover:text-white cursor-pointer"
                onClick={() => speakText(parseResult.responseSpeech || '')}
              />
            </div>
            <p className="text-slate-300">{parseResult.responseSpeech}</p>
          </div>
        )}

        {/* Example Commands */}
        <div className="mb-6">
          <div className="text-[11px] font-semibold text-slate-400 mb-2">
            {t('voice.tryAsking', language)}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              'Open inventory',
              'What are today’s sales?',
              'Add Cotton Saree price 2500 stock 12',
              'Go to my Mini-Site',
              'Show products expiring soon',
            ].map((cmd, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setTranscript(cmd);
                }}
                className="text-[11px] bg-slate-800 hover:bg-slate-700/80 text-slate-300 px-2.5 py-1 rounded-lg border border-slate-700/50 transition-colors text-left"
              >
                "{cmd}"
              </button>
            ))}
          </div>
        </div>

        {/* Action button */}
        <button
          onClick={processVoiceCommand}
          disabled={isProcessing || !transcript.trim()}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 hover:opacity-95 text-white font-bold text-sm shadow-lg shadow-purple-600/30 flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isProcessing ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Analyzing AI Voice Intent...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>{t('voice.confirmBtn', language)}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
