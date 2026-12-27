// Press the letter shown in a nav box to go to that section
document.addEventListener('keydown', (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.repeat) return;
  if (event.target instanceof HTMLElement && event.target.closest('input, textarea, select, [contenteditable="true"]')) return;

  document.querySelectorAll('nav a').forEach((link) => {
    const box = link.querySelector('kbd');
    if (box && box.textContent.toLowerCase() === event.key.toLowerCase()) {
      link.click();
    }
  });
});

// Copy email
const copyButton = document.querySelector('#copy-email');
if (copyButton) {
  copyButton.addEventListener('click', async () => {
    const status = document.querySelector('#copy-status');
    try {
      await navigator.clipboard.writeText('erronlolha@gmail.com');
      status.textContent = 'Email copied';
    } catch {
      status.textContent = 'Could not copy. Please select the address.';
    }
  });
}