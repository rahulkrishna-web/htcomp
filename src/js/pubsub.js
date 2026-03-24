/* src/js/pubsub.js - Global Event Bus for HTComp */
window.htc = window.htc || {};

window.htc.bus = (function() {
    const events = {};

    return {
        /**
         * Subscribe to an event
         * @param {string} event - Event name
         * @param {function} callback - Function to execute
         * @returns {function} Unsubscribe function
         */
        subscribe: function(event, callback) {
            if (!events[event]) events[event] = [];
            events[event].push(callback);
            
            // Return unsubscribe function
            return () => {
                events[event] = events[event].filter(cb => cb !== callback);
            };
        },

        /**
         * Publish an event
         * @param {string} event - Event name
         * @param {any} data - Data to pass to subscribers
         */
        publish: function(event, data) {
            if (!events[event]) return;
            events[event].forEach(callback => {
                try {
                    callback(data);
                } catch (e) {
                    console.error(`Error in PubSub listener for ${event}:`, e);
                }
            });
        }
    };
})();
