/**
 * downloads.js – Kitchi3 download page logic
 *
 * ============================================================
 *  SLOT FOR YOUR APP FOLDER / ZIP
 * ============================================================
 *  Replace the value of APP_DOWNLOAD_URL below with either:
 *
 *  1. A relative path to a zip file you commit to this repo
 *     e.g.  "./releases/Kitchi3-v1.0.0.zip"
 *
 *  2. A full URL where the app is hosted
 *     e.g.  "https://your-cdn.com/Kitchi3-latest.zip"
 *
 *  3. (Local testing only) A blob / object URL if you later
 *     add a file-picker that reads from the user's machine.
 *
 *  After you put the real file or URL here, the Download button
 *  on the page will point to it and trigger a real download.
 * ============================================================
 */

const APP_DOWNLOAD_URL = "./Kitchi3.zip"; // ← REPLACE THIS with your real app folder/zip path or URL

// Optional: change the suggested filename users see when saving
const DOWNLOAD_FILENAME = "Kitchi3.zip";

// -------------------------------------------------------
// Everything below wires the button to the value above.
// You normally do not need to edit this section.
// -------------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("download-btn");

  if (!btn) {
    console.warn("Download button not found");
    return;
  }

  // Point the <a> to the configured URL and set a clean filename
  btn.href = APP_DOWNLOAD_URL;
  btn.setAttribute("download", DOWNLOAD_FILENAME);

  // Optional visual feedback while the browser starts the download
  btn.addEventListener("click", (e) => {
    // If the URL is still the placeholder, prevent download and warn
    if (APP_DOWNLOAD_URL === "./Kitchi3.zip") {
      // Comment out the next two lines once you have replaced the placeholder
      // e.preventDefault();
      // alert("Please replace APP_DOWNLOAD_URL in downloads.js with the real path or URL of your app.");
    }

    // Brief "Downloading…" state (purely cosmetic)
    const originalText = btn.textContent;
    btn.textContent = "Starting download…";
    btn.classList.add("disabled");

    setTimeout(() => {
      btn.textContent = originalText;
      btn.classList.remove("disabled");
    }, 1800);
  });
});
