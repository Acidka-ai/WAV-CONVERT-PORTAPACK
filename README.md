# WAV-CONVERT-PORTAPACK

YoptaScript WAV converter for PortaPack.

## Run

```bash
chmod +x ./convert
./convert /path/to/input.wav
```

The converter reads a RIFF/WAVE file and writes `<name>_soundboard.wav` next to the source file with:

- mono audio
- 48000 Hz sample rate
- 8-bit unsigned PCM

## Files

- `convert.yopta` - converter logic written in YoptaScript
- `yopta-register.js` - Node.js loader that transpiles `.yopta` to JavaScript on the fly
- `convert` - portable launcher
