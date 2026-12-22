# Presentation video

A 73-second overview of Corbel & Ash: the platform, the scope and the tools. It is one HTML page
animated with GSAP and rendered to MP4 with [HyperFrames](https://github.com/heygen-com/hyperframes)
(Apache 2.0, runs locally). Concept project: fictional studio, sample data, AI-generated images.

```bash
npm run check    # lint, layout and contrast
npm run render   # MP4 in renders/ (git-ignored)
```

Needs Node 22.19+ and FFmpeg with FFprobe on the PATH, or `HYPERFRAMES_FFMPEG_PATH` and `HYPERFRAMES_FFPROBE_PATH`.
The screenshots in `assets/shots` come from the site. Figtree is under the SIL Open Font License.
