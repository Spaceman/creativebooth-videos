// Shader transitions configuration for CreativeBooth.tools
// Using IIFE format for browser compatibility

(function() {
  'use strict';
  
  // Wait for everything to load
  window.addEventListener('load', function() {
    // Check if HyperShader is available (loaded via CDN or global)
    if (typeof HyperShader === 'undefined') {
      console.warn('HyperShader not available, using fallback timeline');
      return;
    }
    
    try {
      // Initialize shader transitions
      var shaderTl = HyperShader.init({
        bgColor: '#0f0c29',
        accentColor: '#00d4ff',
        scenes: ['scene1', 'scene2', 'scene3'],
        transitions: [
          {
            time: 3.0,
            shader: 'glitch',
            duration: 0.7,
            ease: 'power2.inOut'
          },
          {
            time: 7.0,
            shader: 'flash-through-white',
            duration: 0.6,
            ease: 'power2.inOut'
          }
        ],
        timeline: window.__timelines['main'],
        compositionId: 'main'
      });
      
      // Replace the original timeline with the shader-enhanced one
      window.__timelines['main'] = shaderTl;
      console.log('Shader transitions initialized successfully');
    } catch (e) {
      console.warn('Failed to initialize shader transitions:', e);
    }
  });
})();
