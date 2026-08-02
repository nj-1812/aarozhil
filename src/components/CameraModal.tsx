import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Camera, X, RefreshCw, Upload, Check, AlertTriangle, Image as ImageIcon } from 'lucide-react';

interface CameraModalProps {
  onImageCaptured?: (base64: string) => void;
  title?: string;
}

export const CameraModal: React.FC<CameraModalProps> = ({ onImageCaptured, title }) => {
  const { isCameraOpen, setIsCameraOpen, setIsFashionScanOpen, venture } = useApp();

  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [cameraError, setCameraError] = useState<string>('');
  const [isLoadingCamera, setIsLoadingCamera] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (isCameraOpen) {
      startCamera();
    } else {
      stopCamera();
    }
  }, [isCameraOpen]);

  const startCamera = async () => {
    setCameraError('');
    setIsLoadingCamera(true);
    setCapturedImage(null);

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera access not supported on this device/browser.');
      }

      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });

      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err: any) {
      console.warn('Camera permission or availability error:', err);
      setCameraError(
        'Could not access live camera (iframe or browser permission restricted). Please use file upload below.'
      );
    } finally {
      setIsLoadingCamera(false);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
      setCapturedImage(dataUrl);
      stopCamera();
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setCapturedImage(event.target.result as string);
          stopCamera();
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleConfirmImage = () => {
    if (capturedImage) {
      if (onImageCaptured) {
        onImageCaptured(capturedImage);
      } else if (venture === 'apparel') {
        setIsFashionScanOpen(true);
      }
      setIsCameraOpen(false);
    }
  };

  if (!isCameraOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in">
      <div className="w-full max-w-lg bg-slate-900 border border-cyan-500/30 rounded-2xl p-6 shadow-2xl relative text-white">
        <button
          onClick={() => {
            stopCamera();
            setIsCameraOpen(false);
          }}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-cyan-600/20 border border-cyan-500/40 flex items-center justify-center">
            <Camera className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-base font-bold">{title || 'Camera Scanner'}</h3>
            <p className="text-xs text-slate-400">Capture product photo or scan item</p>
          </div>
        </div>

        {/* Video / Photo Viewport */}
        <div className="relative aspect-video bg-slate-950 rounded-xl overflow-hidden border border-slate-800 flex items-center justify-center mb-4">
          {capturedImage ? (
            <img src={capturedImage} alt="Captured" className="w-full h-full object-contain" />
          ) : stream ? (
            <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
          ) : isLoadingCamera ? (
            <div className="flex flex-col items-center gap-2 text-xs text-slate-400">
              <RefreshCw className="w-6 h-6 animate-spin text-cyan-400" />
              <span>Connecting camera...</span>
            </div>
          ) : (
            <div className="p-4 text-center">
              <ImageIcon className="w-10 h-10 text-slate-600 mx-auto mb-2" />
              <p className="text-xs text-slate-400 mb-3">{cameraError || 'Camera unavailable'}</p>
              <label className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold rounded-lg cursor-pointer transition-colors">
                <Upload className="w-4 h-4" />
                Upload Image File
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>
          )}
          <canvas ref={canvasRef} className="hidden" />
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between gap-3">
          {capturedImage ? (
            <>
              <button
                onClick={startCamera}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Retake Photo
              </button>
              <button
                onClick={handleConfirmImage}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:opacity-95 text-white text-xs font-bold shadow-lg shadow-cyan-600/30 flex items-center justify-center gap-2"
              >
                <Check className="w-4 h-4" />
                Use Captured Image
              </button>
            </>
          ) : stream ? (
            <button
              onClick={capturePhoto}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-bold shadow-lg shadow-cyan-500/30 flex items-center justify-center gap-2"
            >
              <Camera className="w-4 h-4" />
              Snap Photo
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
};
