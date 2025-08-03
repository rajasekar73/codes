import React, { useState, useRef, useEffect } from 'react';
import { Upload, Camera, Zap, Brain, Eye, MessageSquare, Download, Sparkles, FileImage, Cpu } from 'lucide-react';

const ImageCaptioningAI = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [captions, setCaptions] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState('');
  const [confidence, setConfidence] = useState(0);
  const [features, setFeatures] = useState([]);
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [isCameraActive, setIsCameraActive] = useState(false);

  // Simulated AI models and processing
  const imageModels = ['ResNet-50', 'VGG-16', 'MobileNet', 'EfficientNet'];
  const nlpModels = ['LSTM-Attention', 'Transformer', 'GPT Vision', 'BLIP'];

  // Demo captions for different types of images
  const demoCapptions = {
    people: [
      "A group of people standing together and smiling",
      "Portrait of a person looking directly at the camera",
      "People engaged in conversation in a social setting"
    ],
    nature: [
      "Beautiful landscape with mountains in the background",
      "Serene lake surrounded by lush green trees",
      "Colorful sunset over a peaceful countryside"
    ],
    animals: [
      "A cute dog playing in the grass",
      "Majestic cat sitting by the window",
      "Wild bird perched on a tree branch"
    ],
    objects: [
      "Modern architectural building with glass facade",
      "Vintage car parked on a cobblestone street",
      "Colorful flowers blooming in a garden"
    ],
    food: [
      "Delicious meal served on an elegant plate",
      "Fresh fruits arranged in a wooden bowl",
      "Homemade pastries displayed on a rustic table"
    ]
  };

  const simulateImageProcessing = async (imageData) => {
    setIsProcessing(true);
    setCaptions([]);
    setFeatures([]);
    setConfidence(0);

    // Step 1: Image preprocessing
    setProcessingStep('Preprocessing image...');
    await new Promise(resolve => setTimeout(resolve, 800));

    // Step 2: Feature extraction
    setProcessingStep('Extracting visual features with ResNet-50...');
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    // Simulate feature extraction
    const mockFeatures = [
      { name: 'Objects Detected', value: Math.floor(Math.random() * 5) + 2 },
      { name: 'Color Dominance', value: ['Blue', 'Green', 'Red', 'Yellow'][Math.floor(Math.random() * 4)] },
      { name: 'Scene Type', value: ['Indoor', 'Outdoor', 'Urban', 'Natural'][Math.floor(Math.random() * 4)] },
      { name: 'Lighting', value: ['Bright', 'Dim', 'Natural', 'Artificial'][Math.floor(Math.random() * 4)] }
    ];
    setFeatures(mockFeatures);

    // Step 3: Caption generation
    setProcessingStep('Generating captions with Neural Language Model...');
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Step 4: Multiple caption generation
    setProcessingStep('Creating diverse descriptions...');
    await new Promise(resolve => setTimeout(resolve, 800));

    // Generate multiple captions based on image type (simulated)
    const captionTypes = Object.keys(demoCapptions);
    const randomType = captionTypes[Math.floor(Math.random() * captionTypes.length)];
    const selectedCaptions = demoCapptions[randomType];
    
    // Simulate confidence scores
    const generatedCaptions = selectedCaptions.map((caption, index) => ({
      id: index,
      text: caption,
      confidence: (Math.random() * 0.3 + 0.7).toFixed(3), // 70-100% confidence
      model: nlpModels[Math.floor(Math.random() * nlpModels.length)]
    }));

    setCaptions(generatedCaptions);
    setConfidence((Math.random() * 0.2 + 0.8).toFixed(3));
    setProcessingStep('');
    setIsProcessing(false);
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
        simulateImageProcessing(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraActive(true);
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      alert('Camera access denied or not available');
    }
  };

  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0);
      
      const imageData = canvas.toDataURL('image/jpeg');
      setImagePreview(imageData);
      setSelectedImage(new File([imageData], 'camera-capture.jpg'));
      
      // Stop camera
      const stream = video.srcObject;
      const tracks = stream.getTracks();
      tracks.forEach(track => track.stop());
      setIsCameraActive(false);
      
      simulateImageProcessing(imageData);
    }
  };

  const downloadCaption = (caption) => {
    const element = document.createElement('a');
    const file = new Blob([`Image Caption: ${caption.text}\nConfidence: ${caption.confidence}\nModel: ${caption.model}`], 
                         { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = 'image-caption.txt';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 p-4">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-64 h-64 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="relative">
              <Brain className="w-16 h-16 text-cyan-400 mr-4" />
              <Sparkles className="w-6 h-6 text-yellow-400 absolute -top-2 -right-2 animate-pulse" />
            </div>
            <div className="text-left">
              <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Neural Vision
              </h1>
              <p className="text-xl text-gray-300 font-light">AI Image Captioning System</p>
            </div>
          </div>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            Advanced computer vision meets natural language processing. Upload an image and watch our AI describe what it sees with human-like understanding.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6 shadow-2xl">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Upload className="w-6 h-6 mr-2 text-cyan-400" />
                Image Input
              </h2>
              
              <div className="space-y-4">
                {/* File Upload */}
                <div 
                  className="border-2 border-dashed border-cyan-400/50 rounded-xl p-8 text-center hover:border-cyan-400 transition-colors cursor-pointer bg-gradient-to-br from-cyan-500/10 to-purple-500/10"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <FileImage className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
                  <p className="text-white mb-2">Click to upload an image</p>
                  <p className="text-gray-400 text-sm">Supports JPG, PNG, GIF up to 10MB</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </div>

                {/* Camera Option */}
                <div className="flex gap-4">
                  <button
                    onClick={startCamera}
                    disabled={isCameraActive}
                    className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 text-white py-3 px-6 rounded-xl font-semibold transition-all transform hover:scale-105 flex items-center justify-center"
                  >
                    <Camera className="w-5 h-5 mr-2" />
                    {isCameraActive ? 'Camera Active' : 'Use Camera'}
                  </button>
                  
                  {isCameraActive && (
                    <button
                      onClick={captureImage}
                      className="bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white py-3 px-6 rounded-xl font-semibold transition-all transform hover:scale-105"
                    >
                      Capture
                    </button>
                  )}
                </div>
              </div>

              {/* Camera Preview */}
              {isCameraActive && (
                <div className="mt-4">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className="w-full rounded-xl"
                  />
                </div>
              )}
              
              <canvas ref={canvasRef} className="hidden" />
            </div>

            {/* Image Preview */}
            {imagePreview && (
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6 shadow-2xl">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <Eye className="w-5 h-5 mr-2 text-green-400" />
                  Image Preview
                </h3>
                <div className="relative group">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full rounded-xl shadow-lg transition-transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
              </div>
            )}
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {/* Processing Status */}
            {isProcessing && (
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6 shadow-2xl">
                <div className="flex items-center mb-4">
                  <Cpu className="w-6 h-6 text-yellow-400 mr-2 animate-spin" />
                  <h3 className="text-xl font-bold text-white">AI Processing</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">{processingStep}</span>
                    <Zap className="w-4 h-4 text-yellow-400 animate-pulse" />
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-cyan-400 to-purple-400 h-2 rounded-full animate-pulse" style={{width: '75%'}}></div>
                  </div>
                </div>
              </div>
            )}

            {/* Features Extracted */}
            {features.length > 0 && (
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6 shadow-2xl">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <Brain className="w-5 h-5 mr-2 text-purple-400" />
                  Visual Features Detected
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {features.map((feature, index) => (
                    <div key={index} className="bg-white/5 rounded-lg p-3">
                      <div className="text-sm text-gray-400">{feature.name}</div>
                      <div className="text-white font-semibold">{feature.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Generated Captions */}
            {captions.length > 0 && (
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6 shadow-2xl">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <MessageSquare className="w-5 h-5 mr-2 text-green-400" />
                  Generated Captions
                </h3>
                <div className="space-y-4">
                  {captions.map((caption, index) => (
                    <div key={caption.id} className="group">
                      <div className="bg-gradient-to-r from-white/10 to-white/5 rounded-xl p-4 border border-white/10 hover:border-white/30 transition-all">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="text-white text-lg leading-relaxed mb-2">
                              "{caption.text}"
                            </p>
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-400">
                                Model: {caption.model}
                              </span>
                              <div className="flex items-center">
                                <span className="text-green-400 mr-2">
                                  {(parseFloat(caption.confidence) * 100).toFixed(1)}% confident
                                </span>
                              </div>
                            </div>
                          </div>
                          <button
                            onClick={() => downloadCaption(caption)}
                            className="ml-4 p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                          >
                            <Download className="w-4 h-4 text-gray-300" />
                          </button>
                        </div>
                        
                        {/* Confidence bar */}
                        <div className="mt-3 w-full bg-gray-700 rounded-full h-1">
                          <div 
                            className="bg-gradient-to-r from-green-400 to-teal-400 h-1 rounded-full transition-all duration-1000"
                            style={{width: `${parseFloat(caption.confidence) * 100}%`}}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Model Info */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6 shadow-2xl">
              <h3 className="text-xl font-bold text-white mb-4">AI Architecture</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Vision Model</span>
                  <span className="text-cyan-400 font-semibold">ResNet-50</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Language Model</span>
                  <span className="text-purple-400 font-semibold">Transformer + LSTM</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Training Data</span>
                  <span className="text-pink-400 font-semibold">MS COCO + Visual Genome</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Parameters</span>
                  <span className="text-green-400 font-semibold">~50M</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-gray-400">
            Powered by deep learning • Computer Vision + NLP • Real-time processing
          </p>
        </div>
      </div>
    </div>
  );
};

export default ImageCaptioningAI;