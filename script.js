// Email links often open a blank page on computers with no email app set up.
// So on a computer, clicking the address copies it. Phones open their email app as usual.
const message = document.querySelector(".status");
let hideMessage;

for (const link of document.querySelectorAll(".email")) {
  link.addEventListener("click", async (event) => {
    if (matchMedia("(pointer: coarse)").matches || !navigator.clipboard) return;
    event.preventDefault();
    try {
      await navigator.clipboard.writeText(link.href.replace("mailto:", ""));
    } catch {
      location.href = link.href;
      return;
    }
    message.textContent = "Email copied";
    clearTimeout(hideMessage);
    hideMessage = setTimeout(() => { message.textContent = ""; }, 2000);
  });
}
