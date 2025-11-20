chrome.commands.onCommand.addListener((command) => {
	// Get the active tab ID
	chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
		if (tabs[0]) {
			// Send the command message to the content script in the active tab
			chrome.tabs.sendMessage(tabs[0].id, { command: command });
		}
	});
});
