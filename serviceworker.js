chrome.runtime.onMessage.addListener((msg) => {
  if (msg.action === "startPomodoro") {
    chrome.alarms.clear("pomodoro", () => {
      chrome.alarms.create("pomodoro", {
        delayInMinutes: 25
      });
    });
  }

  if (msg.action === "pausePomodoro") {
    chrome.alarms.clear("pomodoro");
  }
});

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name !== "pomodoro") return;

  chrome.notifications.create({
    type: "basic",
    title: "Pomodoro Complete!",
    message: "Time for a break.",
    iconUrl: "/icons/icon128.png"
  });

  chrome.windows.create({
    url: chrome.runtime.getURL("funfact/funfact.html"),
    type: "popup",
    width: 450,
    height: 350
  });
});