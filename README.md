Repair candidate 2.3.0. Run npm test for syntax checks. GitHub workflow is manual only; do not compile until Windows runtime acceptance tests pass. Existing Electron dependency retained pending compatibility/security review. Advanced effects, VST3 and OFX not implemented. Export resolution and fps controls added.

2.4 Audio Editor: select a timeline clip, click Audio Editor / FX, adjust and Apply. Clip effects are saved in project JSON and applied in MP4 export. Audition plays the original source, not processed audio. No waveform editor or VST3 host yet. FFmpeg filter chain tested with generated audio; Windows GUI not tested. No installer compiled.

## 2.5 conversion
Export Media supports combined, video-only, audio-only and separate files. Convert Media operates on a single source without a project. Ten video and ten audio formats; FFmpeg codec availability varies. Separate export runs twice. Individual track and range export not implemented. Windows runtime not tested.

## 2.6 repair
Fixed export mode shadowing, audio padding, concurrent job guard, direct source overwrite protection, missing preview defaults. Double-click track name to set height (40–240 pixels). Existing preview divider remains draggable. `npm test` checks syntax; `npm run test:media` exercises actual main-process handlers with mocked Electron and real FFmpeg/FFprobe on PATH. Passed audio-only, video-only, combined export, duration checks, source overwrite protection and conversion on Linux. Windows GUI not tested. Manual build workflow runs media tests before compiling; no installer compiled. Remaining: processed preview, waveforms, native plug-ins, drag track height, full format matrix regression, cancellation during probing and partial-output cleanup.

## Timeline region update
Drag ruler to select, drag yellow edges to resize, blue bar to move, click ruler to seek. Loop region and Clear region controls. Windows interaction tests pending.

## 2.8 timeline repairs
Region clamping, frame-grid ruler snapping, loop indicator restoration, white playhead, restart at end. npm test includes 11 timeline math assertions. npm run test:media passed all five reported checks. Windows UI not tested; no installer built. Selected-region export remains pending.
