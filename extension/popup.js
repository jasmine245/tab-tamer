// Query all open tabs across all windows
chrome.tabs.query({}, (tabs) => {
  const tabCount = document.getElementById("tab-count");
  const tabList = document.getElementById("tab-list");

  // Show count
  tabCount.textContent = `${tabs.length} tabs open`;

  // Render each tab
  tabs.forEach((tab) => {
    const item = document.createElement("div");
    item.className = "tab-item";

    const title = document.createElement("p");
    title.className = "tab-title";
    title.textContent = tab.title || "Untitled";

    const url = document.createElement("p");
    url.className = "tab-url";
    url.textContent = tab.url || "";

    item.appendChild(title);
    item.appendChild(url);
    tabList.appendChild(item);
  });
});