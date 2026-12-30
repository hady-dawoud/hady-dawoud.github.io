// Email links often open a blank page on computers with no email app set up.
// So on a computer, clicking the address copies it. Phones open their email app as usual.
for (const link of document.querySelectorAll('a[href^="mailto:"]')) {
  link.addEventListener("click", async (event) => {
    if (matchMedia("(pointer: coarse)").matches || !navigator.clipboard) return;
    event.preventDefault();
    const address = link.href.replace("mailto:", "");
    const status = document.getElementById("copy-status");
    link.style.minWidth = `${link.offsetWidth}px`;
    try {
      await navigator.clipboard.writeText(address);
      link.textContent = "Email copied";
      status.textContent = `${address} copied`;
    } catch {
      location.href = link.href;
      return;
    }
    clearTimeout(link.timer);
    link.timer = setTimeout(() => {
      link.textContent = address;
      status.textContent = "";
    }, 2000);
  });
}
