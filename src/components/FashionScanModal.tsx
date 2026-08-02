import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FashionScanResult } from '../types';
import { Sparkles, Camera, Upload, X, RefreshCw, Shirt, Tag, CheckCircle2, ArrowRight } from 'lucide-react';

export const FashionScanModal: React.FC = () => {
  const { isFashionScanOpen, setIsFashionScanOpen, language, addProduct } = useApp();

  const [selectedImage, setSelectedImage] = useState<string | null>(
    'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80'
  );
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanResult, setScanResult] = useState<FashionScanResult | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setSelectedImage(event.target.result as string);
          setScanResult(null);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const runFashionScan = async () => {
    if (!selectedImage) return;

    setIsScanning(true);
    try {
      const res = await fetch('/api/ai/fashion-scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: selectedImage, language }),
      });

      const json = await res.json();
      if (json.success && json.scanResult) {
        setScanResult(json.scanResult);
      }
    } catch (err) {
      console.error('Fashion scan error:', err);
    } finally {
      setIsScanning(false);
    }
  };

  const handleAddScannedToInventory = async () => {
    if (!scanResult) return;

    await addProduct({
      name: `${scanResult.clothingType} - ${scanResult.primaryColor}`,
      category: scanResult.styleCategory || 'Ethnic Wear',
      price: 2800,
      costPrice: 1800,
      stockQty: 10,
      unit: 'units',
      fabric: scanResult.fabricType,
      color: scanResult.primaryColor,
      imageUrl: selectedImage || undefined,
    });

    setIsFashionScanOpen(false);
  };

  if (!isFashionScanOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in">
      <div className="w-full max-w-2xl bg-slate-900 border border-pink-500/40 rounded-2xl p-6 shadow-2xl relative text-white my-8 max-h-[90vh] overflow-y-auto">
        <button
          onClick={() => setIsFashionScanOpen(false)}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-pink-600 to-purple-600 flex items-center justify-center shadow-lg shadow-pink-500/30">
            <Shirt className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold flex items-center gap-2">
              AI Fashion & Garment Scanner
              <Sparkles className="w-4 h-4 text-pink-400" />
            </h3>
            <p className="text-xs text-slate-400">
              Multimodal garment analysis, fabric recognition & dynamic pricing recommendations
            </p>
          </div>
        </div>

        {/* Garment Image Preview & Upload */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="relative aspect-square bg-slate-950 rounded-xl overflow-hidden border border-slate-800 flex items-center justify-center">
            {selectedImage ? (
              <img src={selectedImage} alt="Garment" className="w-full h-full object-cover" />
            ) : (
              <p className="text-xs text-slate-500">No image selected</p>
            )}

            <div className="absolute bottom-3 left-3 right-3 flex gap-2">
              <label className="flex-1 py-2 bg-slate-900/90 hover:bg-slate-900 border border-slate-700 text-white text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 cursor-pointer backdrop-blur-md shadow-lg">
                <Upload className="w-3.5 h-3.5 text-pink-400" />
                Upload Image
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            </div>
          </div>

          <div className="flex flex-col justify-between">
            <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
              <div className="font-semibold text-slate-200 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-pink-400" />
                What Fashion Scan Analyzes:
              </div>
              <ul className="text-slate-400 space-y-1 pl-4 list-disc">
                <li>Clothing type & weave pattern</li>
                <li>Primary color palette</li>
                <li>Fabric type (Silk, Khadi, Denim, Cotton)</li>
                <li>Occasion suitability & styling advice</li>
                <li>Dynamic market pricing suggestion</li>
              </ul>
            </div>

            <button
              onClick={runFashionScan}
              disabled={isScanning || !selectedImage}
              className="mt-4 w-full py-3 rounded-xl bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 hover:opacity-95 text-white font-bold text-sm shadow-lg shadow-pink-600/30 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isScanning ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Scanning Garment with AI...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Run Fashion Scan Analysis</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Scan Results Output */}
        {scanResult && (
          <div className="bg-slate-950 p-5 rounded-xl border border-pink-500/30 space-y-4 animate-in fade-in">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <h4 className="text-base font-bold text-pink-300">{scanResult.clothingType}</h4>
                <p className="text-xs text-slate-400">{scanResult.styleCategory}</p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-semibold border border-emerald-500/30">
                {scanResult.confidenceScore}% Confidence
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-2.5 bg-slate-900 rounded-lg">
                <span className="text-slate-400 block text-[10px]">Color Palette</span>
                <span className="font-semibold text-slate-200">{scanResult.primaryColor}</span>
              </div>
              <div className="p-2.5 bg-slate-900 rounded-lg">
                <span className="text-slate-400 block text-[10px]">Fabric Composition</span>
                <span className="font-semibold text-slate-200">{scanResult.fabricType}</span>
              </div>
              <div className="p-2.5 bg-slate-900 rounded-lg">
                <span className="text-slate-400 block text-[10px]">Pattern / Motif</span>
                <span className="font-semibold text-slate-200">{scanResult.pattern}</span>
              </div>
              <div className="p-2.5 bg-slate-900 rounded-lg">
                <span className="text-slate-400 block text-[10px]">Suggested Price Range</span>
                <span className="font-bold text-amber-400">{scanResult.estimatedPriceRange}</span>
              </div>
            </div>

            <div>
              <span className="text-xs font-semibold text-slate-300 block mb-1">Styling Advice:</span>
              <ul className="text-xs text-slate-300 space-y-1 pl-4 list-disc">
                {scanResult.stylingTips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>

            <button
              onClick={handleAddScannedToInventory}
              className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <CheckCircle2 className="w-4 h-4" />
              Add Scanned Item to Apparel Inventory
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
