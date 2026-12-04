const emailCopyButton = document.querySelector('[data-copy-email]');

if (emailCopyButton) {
  const control = emailCopyButton.closest('.contact-copy-control');
  const copyIcon = emailCopyButton.querySelector('.contact-copy-icon');
  const checkIcon = emailCopyButton.querySelector('.contact-copy-check');
  const feedback = control.querySelector('[role="status"]');
  const feedbackDuration = 2000;
  let resetTimer;
  let copying = false;

  const resetFeedback = () => {
    clearTimeout(resetTimer);
    copyIcon.toggleAttribute('hidden', false);
    checkIcon.toggleAttribute('hidden', true);
    emailCopyButton.removeAttribute('data-copied');
    feedback.textContent = '';
  };

  emailCopyButton.addEventListener('click', async (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (copying) return;
    copying = true;
    resetFeedback();
    emailCopyButton.setAttribute('aria-busy', 'true');
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(emailCopyButton.dataset.copyEmail);
      copyIcon.toggleAttribute('hidden', true);
      checkIcon.toggleAttribute('hidden', false);
      emailCopyButton.setAttribute('data-copied', '');
      feedback.textContent = 'Copied!';
    } catch {
      feedback.textContent = 'Copy failed';
      const hint = document.createElement('span');
      hint.className = 'contact-sr-only';
      hint.textContent = '. Select the email address and copy it manually.';
      feedback.append(hint);
    } finally {
      copying = false;
      emailCopyButton.removeAttribute('aria-busy');
      resetTimer = setTimeout(resetFeedback, feedbackDuration);
    }
  });
  window.addEventListener('pagehide', resetFeedback);
  control.hidden = false;
}
