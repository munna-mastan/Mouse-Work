// The Varity Of Bangladesh — small interactions

// Mobile navigation
const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");
if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const open = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  siteNav.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
      siteNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

// 50 glimpses of village Bangladesh — original short scenes
const glimpses = [
  "A village pond at dawn, mist sitting on the water",
  "Grandmother shelling peas on the courtyard steps",
  "A ferry ghat waking up with tea stalls and bicycle bells",
  "Golden paddy being threshed by foot and fan",
  "Ducks crossing the homestead yard in single file",
  "A boy flying a kite from a harvested field",
  "Monsoon rain drumming a whole orchestra on a tin roof",
  "A fisherman casting a round net at first light",
  "Mustard fields turning a whole district yellow",
  "A bride's hands patterned with fresh mehndi",
  "Rickshaw bells answering each other down a shaded lane",
  "Winter pitha cakes steaming at a roadside stall",
  "A Baul singer on a train, ektara in hand",
  "Children racing paper boats in a flooded lane",
  "Jackfruit ripening above a village courtyard",
  "A weaver's loom clicking inside a Jamdani workshop",
  "Tea pickers moving like colour across a Sylhet garden",
  "A haor village watching the water become a sea",
  "Buffalo carts creaking home at harvest dusk",
  "A village fair ferris wheel turning against the evening sky",
  "Fireflies gathering over a dark banana grove",
  "A school boat collecting children from char islands",
  "Sugarcane juice pressed fresh at the bazaar corner",
  "A grandmother's Nakshi Kantha, stitched with family stories",
  "Cricket on a dried pond bed, stumps made of brick",
  "A fish market at dawn, silver hilsa on ice",
  "Palm trees reflected perfectly in still pond water",
  "A wedding boat decorated with marigolds",
  "Old men playing chess under a banyan tree",
  "A potter in Rudrapur shaping clay by hand",
  "Rain lilies opening after the first monsoon shower",
  "A village doctor cycling between homesteads",
  "Mangoes falling in a summer storm, children running",
  "A launch journey overnight down a wide, dark river",
  "Women drawing alpana patterns for a festival morning",
  "A blacksmith's forge glowing in a village workshop",
  "Swallows nesting in the eaves of a mud house",
  "A tea stall parliament debating everything until midnight",
  "Green parrots bursting out of a mango tree",
  "A farmer guiding egrets and plough across wet earth",
  "Durga Puja drums echoing over an autumn pond",
  "A library boat bringing books to river villages",
  "Betel leaf gardens shaded like green cathedrals",
  "A young girl reciting Nazrul at a village function",
  "Sunset turning the Padma the colour of copper",
  "A winter morning wrapped in a hand-stitched kantha",
  "Village volunteers raising an embankment before the floods",
  "A lullaby in Bangla, sung from a veranda swing",
  "The first jackfruit of the season, shared with every neighbour",
  "A whole village gathered for one television, one big match"
];

const list = document.getElementById("glimpsesList");
const count = document.getElementById("glimpsesCount");

if (list) {
  glimpses.forEach((text) => {
    const item = document.createElement("li");
    item.textContent = text;
    item.tabIndex = 0;
    item.setAttribute("role", "button");
    item.setAttribute("aria-pressed", "false");
    const toggle = () => {
      const loved = item.classList.toggle("loved");
      item.setAttribute("aria-pressed", String(loved));
      updateCount();
    };
    item.addEventListener("click", toggle);
    item.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggle();
      }
    });
    list.appendChild(item);
  });
}

function updateCount() {
  if (!count || !list) return;
  const loved = list.querySelectorAll("li.loved").length;
  count.textContent = loved
    ? `You loved ${loved} glimpse${loved === 1 ? "" : "s"} so far.`
    : "";
}

// Reveal sections gently as they scroll into view
const revealTargets = document.querySelectorAll(".section, .closing");
if ("IntersectionObserver" in window && revealTargets.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealTargets.forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });
}
