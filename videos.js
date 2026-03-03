// ─────────────────────────────────────────────────────────────────────────────
// VIDEO LIBRARY — add new 360° equirectangular videos here
//
// Fields:
//   id          unique identifier (no spaces)
//   title       display name shown in the gallery
//   description short subtitle shown on the card
//   file        path relative to index.html  — or a full https:// URL
//   color       accent color for the gallery card  (any CSS color)
//   rotation    Y-axis offset in degrees to set the initial camera direction
//               (try -90 if the video starts facing the wrong way)
// ─────────────────────────────────────────────────────────────────────────────

const VIDEOS = [
  {
    id: "noho-animation-01",
    title: "NOHO Animation 01",
    description: "360° architectural VR visualization",
    file: "2bfd41d1-5a15-4a9c-9a3a-9c2c520529ec.mp4",
    color: "#2563eb",
    rotation: -90
  },
  {
    id: "noho-animation-02",
    title: "NOHO Animation 02",
    description: "360° architectural VR visualization",
    file: "7c92debf-cf4f-41ea-a96b-a5091ae58a3f.mp4",
    color: "#7c3aed",
    rotation: -90
  }

  // ── Add more videos below ────────────────────────────────────────────────
  // {
  //   id: "my-video-02",
  //   title: "My Video 02",
  //   description: "Another 360° scene",
  //   file: "videos/my-video-02.mp4",   // put files in a videos/ subfolder
  //   color: "#7c3aed",
  //   rotation: 0
  // },
];
