/**
 * Hacker News API Client
 * Base URL: https://hacker-news.firebaseio.com/v0/
 */
const BASE_URL = 'https://hacker-news.firebaseio.com/v0';
/**
 * Fetch an item by ID
 */
export async function getItem(itemId) {
    try {
        const response = await fetch(`${BASE_URL}/item/${itemId}.json`);
        if (!response.ok) {
            return null;
        }
        return (await response.json());
    }
    catch (error) {
        console.error(`Error fetching item ${itemId}:`, error);
        return null;
    }
}
/**
 * Fetch a user by ID
 */
export async function getUser(userId) {
    try {
        const response = await fetch(`${BASE_URL}/user/${userId}.json`);
        if (!response.ok) {
            return null;
        }
        return (await response.json());
    }
    catch (error) {
        console.error(`Error fetching user ${userId}:`, error);
        return null;
    }
}
/**
 * Fetch story IDs by type
 */
export async function getStoryIds(type) {
    try {
        const response = await fetch(`${BASE_URL}/${type}.json`);
        if (!response.ok) {
            return [];
        }
        return (await response.json());
    }
    catch (error) {
        console.error(`Error fetching ${type}:`, error);
        return [];
    }
}
/**
 * Fetch max item ID
 */
export async function getMaxItem() {
    try {
        const response = await fetch(`${BASE_URL}/maxitem.json`);
        if (!response.ok) {
            return 0;
        }
        return (await response.json());
    }
    catch (error) {
        console.error('Error fetching max item:', error);
        return 0;
    }
}
/**
 * Fetch recent updates
 */
export async function getUpdates() {
    try {
        const response = await fetch(`${BASE_URL}/updates.json`);
        if (!response.ok) {
            return { items: [], profiles: [] };
        }
        return (await response.json());
    }
    catch (error) {
        console.error('Error fetching updates:', error);
        return { items: [], profiles: [] };
    }
}
/**
 * Fetch multiple items by IDs
 */
export async function getItems(itemIds) {
    const items = await Promise.all(itemIds.map(id => getItem(id)));
    return items.filter((item) => item !== null);
}
//# sourceMappingURL=hn-api.js.map