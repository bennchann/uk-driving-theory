# Hazard perception clips

The app ships with **canvas-drawn** hazard scenarios that need no video files.

You can optionally add your own video clips here:

1. Put an `.mp4` file in this folder, e.g. `my-clip.mp4`.
2. Add an entry to `clips.json`:

```json
[
  {
    "id": "my-clip",
    "title": "Town centre",
    "description": "Approaching a busy junction.",
    "src": "my-clip.mp4",
    "durationMs": 14000,
    "windows": [
      { "startMs": 5000, "endMs": 8000, "label": "Pedestrian steps off the kerb" }
    ]
  }
]
```

`windows` define where clicks score. A click at the **start** of a window scores
5 points, falling to 1 by the end (matching the real DVSA 5→1 system).

> ⚠️ The official DVSA hazard perception clips are copyrighted CGI and must not
> be redistributed. Only add footage you are legally allowed to use.
