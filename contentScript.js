// Function to find all user query elements (this part requires inspection!)
function getAllUserQueries() {
	// *** IMPORTANT: You must change the selector below. ***
	// Inspect the chat page to find the unique CSS selector 
	// that identifies a container holding your question/prompt.
	return document.querySelectorAll('.query-text, .user-message-bubble-color');
}

let queryIndex = -1; // -1 means we haven't started navigating yet

function jumpToQuery(direction) {
	const queries = getAllUserQueries();
	if (queries.length === 0) return;

	if (queryIndex === -1) {
		// If not started, find the last query (closest to bottom)
		queryIndex = queries.length - 1;
	} else {
		// Adjust index based on direction
		queryIndex += direction;
	}

	// Keep the index within bounds
	if (queryIndex < 0) queryIndex = 0;
	if (queryIndex >= queries.length) queryIndex = queries.length - 1;

	// Scroll the target element into view
	queries[queryIndex].scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Listen for the commands defined in manifest.json
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
	if (message.command === "jump-prev") {
		jumpToQuery(-1);
	} else if (message.command === "jump-next") {
		jumpToQuery(1);
	}
});

// Since commands only communicate with the service worker, 
// you'll need a simple background script (Step 4) to relay the command.
