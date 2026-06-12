import React, { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LoadingScreen = ({ onComplete }) => {
  const canvasRef      = useRef(null);
  const containerRef   = useRef(null);
  const [barWidth, setBarWidth]     = useState(0);
  const [progressNum, setProgressNum] = useState(0);

  return null;
};

export default LoadingScreen;
