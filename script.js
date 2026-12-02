(() => {
  'use strict';

  /* ------------------------------------------------------------------
     1. VSL Dummy Player Simulation
     ------------------------------------------------------------------ */
  const vslPlayer = document.getElementById('vslPlayer');
  const vslPoster = document.getElementById('vslPoster');
  const vslActive = document.getElementById('vslActive');
  const vslPlayBtn = document.getElementById('vslPlayBtn');
  const vslToggleBtn = document.getElementById('vslToggleBtn');
  const vslResetBtn = document.getElementById('vslResetBtn');
  const vslProgressFill = document.getElementById('vslProgressFill');
  const vslProgressTrack = document.getElementById('vslProgressTrack');
  const vslTime = document.getElementById('vslTime');

  const TOTAL_SECONDS = 258; // 04:18
  let elapsed = 46;
  let timerId = null;

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const renderVslState = () => {
    const pct = Math.min(100, Math.round((elapsed / TOTAL_SECONDS) * 100));
    vslProgressFill.style.width = `${pct}%`;
    vslProgressTrack.setAttribute('aria-valuenow', String(pct));
    vslTime.textContent = `${formatTime(elapsed)} / ${formatTime(TOTAL_SECONDS)}`;
  };

  const setPlaying = (playing) => {
    vslPlayer.dataset.playing = playing ? 'true' : 'false';
    vslToggleBtn.textContent = playing ? 'Pause' : 'Resume';
    clearInterval(timerId);
    if (playing) {
      timerId = setInterval(() => {
        elapsed = elapsed + 1 >= TOTAL_SECONDS ? 0 : elapsed + 1;
        renderVslState();
      }, 1000);
    }
  };

  if (vslPlayBtn) {
    vslPlayBtn.addEventListener('click', () => {
      vslPoster.hidden = true;
      vslActive.hidden = false;
      renderVslState();
      setPlaying(true);
    });
  }

  if (vslToggleBtn) {
    vslToggleBtn.addEventListener('click', () => {
      const isPlaying = vslPlayer.dataset.playing === 'true';
      setPlaying(!isPlaying);
    });
  }

  if (vslResetBtn) {
    vslResetBtn.addEventListener('click', () => {
      setPlaying(false);
      elapsed = 46;
      vslActive.hidden = true;
      vslPoster.hidden = false;
    });
  }

  if (vslProgressTrack) {
    vslProgressTrack.addEventListener('click', (e) => {
      const rect = vslProgressTrack.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      elapsed = Math.round(ratio * TOTAL_SECONDS);
      renderVslState();
    });
  }

  /* ------------------------------------------------------------------
     2. Video Testimonial Modal (Real MP4 Playback)
     ------------------------------------------------------------------ */
  const modal = document.getElementById('videoModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const modalTitle = document.getElementById('modalTitle');
  const modalVideo = document.getElementById('modalVideo');

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (modalVideo) {
      modalVideo.pause();
      modalVideo.removeAttribute('src');
      modalVideo.load();
    }
  };

  document.querySelectorAll('.video-card__thumb').forEach((btn) => {
    btn.addEventListener('click', () => {
      modalTitle.textContent = btn.dataset.videoTitle || 'Client Testimonial';
      if (modalVideo && btn.dataset.videoSrc) {
        modalVideo.src = btn.dataset.videoSrc;
        modalVideo.play().catch(() => {});
      }
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      modalClose.focus();
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  /* ------------------------------------------------------------------
     3. Placeholder Link Toast
     ------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimeout = null;

  document.querySelectorAll('[data-toast]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      toastEl.textContent = link.dataset.toast;
      toastEl.hidden = false;
      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        toastEl.hidden = true;
      }, 3200);
    });
  });
})();
