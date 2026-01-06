# Video Setup Instructions

To properly display the hero video in the website:

1. Move the video file `WhatsApp Video 2026-01-05 at 11.40.10 AM.mp4` from `src/assets/` to `public/videos/`
2. Rename the video file to `hero-video.mp4`
3. The video file should be accessible at `/videos/hero-video.mp4`

This is required because:
- Files in the `public/` directory are served at the root path
- Video files need to be accessible via HTTP requests
- The Hero component references the video at `/videos/hero-video.mp4`

After moving the file, the video should display properly in the hero section.