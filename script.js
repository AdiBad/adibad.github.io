// Today's date at the top of page 1
document.getElementById("today").textContent =
  "Date: " + new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

// Highlight the tab of the page being read
const tabs = document.querySelectorAll(".tabs a");
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    for (const tab of tabs) {
      if (tab.hash === "#" + entry.target.id) tab.setAttribute("aria-current", "true");
      else tab.removeAttribute("aria-current");
    }
  }
}, { rootMargin: "-30% 0px -65% 0px" });
document.querySelectorAll(".note").forEach(note => observer.observe(note));

// Toy optical map: slide a DNA fragment along a reference until the dots line up.
// Made-up positions, but the score really is computed from the overlap.
const reference = [14, 31, 39, 66, 88, 97, 121, 150, 158, 183, 214, 226, 233, 262, 291, 304, 339, 347, 372, 401, 418, 426, 459, 487, 496, 531, 548, 577, 585, 612, 640, 655, 683];
const START = 398, LENGTH = 200;
const fragment = reference
  .filter(x => x > START && x < START + LENGTH)
  .map((x, i) => x - START + [1, -1, 0][i % 3]);   // a little measurement noise

const dots = (xs, y) => xs.map(x => `<circle cx="${x}" cy="${y}" r="9" fill="#5ff0b0" opacity=".18"/><circle cx="${x}" cy="${y}" r="3.5" fill="#8dffce"/>`).join("");
const strand = (length, y) => `<path d="M0 ${y}H${length}" stroke="#6f86ff" stroke-width="2"/>`;
document.getElementById("reference").innerHTML = strand(700, 20) + dots(reference, 20);
const moving = document.getElementById("fragment");
moving.innerHTML = strand(LENGTH, 80) + dots(fragment, 80);

const slider = document.getElementById("slide");
const result = document.getElementById("result");
function match() {
  const offset = Number(slider.value);
  moving.setAttribute("transform", `translate(${offset} 0)`);
  const score = fragment.reduce((sum, x) => {
    const gap = Math.min(...reference.map(r => Math.abs(r - x - offset)));
    return sum + Math.exp(-gap * gap / 18);
  }, 0) / fragment.length;
  const percent = Math.round(score * 100);
  result.textContent = `${percent}% match. ` + (
    score > 0.75 ? "Got it! Now repeat for every molecule in the sample. You see why I automated this." :
    score > 0.55 ? "Tempting, but that's how false positives happen." :
    "Nope. Keep sliding.");
}
slider.addEventListener("input", match);
match();
