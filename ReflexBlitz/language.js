// Without JS both translations are readable, with direct links to #zh and #en.
(() => {
  const requested = new URLSearchParams(location.search).get("lang");
  const fallback = (navigator.language || "zh").startsWith("zh") ? "zh" : "en";
  const fragment = location.hash.match(/^#(zh|en)(?:-|$)/);
  const language = fragment ? fragment[1] : ["en", "zh"].includes(requested) ? requested : fallback;
  document.documentElement.lang = language === "zh" ? "zh-Hans" : "en";
  document.documentElement.dataset.language = language;
  if (language === "en") document.title = document.querySelector("title").dataset.en;
})();
