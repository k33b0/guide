document.querySelectorAll('#main-content .highlight pre > code').forEach(code => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'btn btn-sm btn-outline-secondary position-absolute top-0 end-0 m-1';
  button.title = 'Copy code';
  button.setAttribute('aria-label', button.title);
  button.innerHTML = '<i class="fa-regular fa-clipboard" aria-hidden="true"></i>';
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.firstChild.className = 'fa-solid fa-check';
      button.title = 'Copied';
    } catch {
      button.firstChild.className = 'fa-solid fa-triangle-exclamation';
      button.title = 'Copy failed. Select and copy the code manually.';
    }
    setTimeout(() => {
      button.firstChild.className = 'fa-regular fa-clipboard';
      button.title = 'Copy code';
    }, 2000);
  });
  code.closest('.highlight').append(button);
});
