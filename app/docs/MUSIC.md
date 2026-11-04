# City After Dark — original city radio

An original procedural soundtrack inspired by 1990s cyberpunk/synthwave: 110 BPM drum-machine kick, noise-synth snare/hi-hats, low-pass saw bass, minor arpeggios and soft chord pads. src/audio.ts generates the music with browser Web Audio; it downloads no recordings, samples, AI service or licensed songs.

The original composition and implementation may be used with this portfolio, including public/commercial hosting, without music royalties. No third-party track is represented as royalty-free. No music credit payment or API key is required.

Default preference is on. Booking/boarding unlocks the browser audio context through a user gesture, then music plays during movement and five-second glimpses. It pauses at stopped memories, hidden tabs and paused rides. The visible Play/Pause control can explicitly start radio while stationary; Mute independently silences it. Browser autoplay restrictions are respected: nothing attempts audible playback before a gesture, and a blocked context offers Play.
