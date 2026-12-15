// PARALLAX POST — WebAudio synth: stamp thump, ink chime, blot buzz,
// curtain swish, sonar ping. No audio files, no network.
'use strict';
var PP = window.PP;
PP.Audio = {
  ctx: null, muted: false,
  ensure: function(){
    if(!this.ctx){ try{ this.ctx = new (window.AudioContext||window.webkitAudioContext)(); }catch(e){} }
    if(this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  },
  tone: function(freq, dur, type, vol, slideTo){
    if(this.muted || !this.ctx) return;
    var t = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t);
    if(slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(vol || 0.12, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.ctx.destination); o.start(t); o.stop(t + dur);
  },
  stamp: function(combo){ this.ensure();
    this.tone(140, 0.14, 'triangle', 0.22, 60);
    this.tone(620 + (combo||1)*70, 0.2, 'sine', 0.13);
    this.tone(930 + (combo||1)*70, 0.26, 'sine', 0.08); },
  blot: function(){ this.ensure(); this.tone(170, 0.24, 'sawtooth', 0.1, 90); },
  hint: function(){ this.ensure(); this.tone(880, 0.3, 'sine', 0.1, 1320); },
  curtain: function(){ this.ensure(); this.tone(320, 0.35, 'triangle', 0.07, 180); },
  sonar: function(){ this.ensure(); this.tone(1180, 0.5, 'sine', 0.09, 1180); },
  clear: function(){ this.ensure(); var self=this;
    [523,659,784,1046].forEach(function(f,i){
      setTimeout(function(){ self.tone(f, 0.34, 'triangle', 0.13); }, i*110); }); },
  tick: function(){ this.tone(980, 0.06, 'square', 0.04); },
};
