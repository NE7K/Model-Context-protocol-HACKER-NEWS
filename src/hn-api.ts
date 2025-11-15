/**
 * Hacker News API Client
 * Base URL: https://hacker-news.firebaseio.com/v0/
 */

const BASE_URL = 'https://hacker-news.firebaseio.com/v0';

export interface HNItem {
  id: number;
  deleted?: boolean;
  type?: 'job' | 'story' | 'comment' | 'poll' | 'pollopt';
  by?: string;
  time?: number;
  text?: string;
  dead?: boolean;
  parent?: number;
  poll?: number;
  kids?: number[];
  url?: string;
  score?: number;
  title?: string;
  parts?: number[];
  descendants?: number;
}

export interface HNUser {
  id: string;
  created: number;
  karma: number;
  about?: string;
  submitted?: number[];
}

export interface HNUpdates {
  items: number[];
  profiles: string[];
}

/**
 * Fetch an item by ID
 */
export async function getItem(itemId: number): Promise<HNItem | null> {
  try {
    const response = await fetch(`${BASE_URL}/item/${itemId}.json`);
    if (!response.ok) {
      return null;
    }
    return (await response.json()) as HNItem | null;
  } catch (error) {
    console.error(`Error fetching item ${itemId}:`, error);
    return null;
  }
}

/**
 * Fetch a user by ID
 */
export async function getUser(userId: string): Promise<HNUser | null> {
  try {
    const response = await fetch(`${BASE_URL}/user/${userId}.json`);
    if (!response.ok) {
      return null;
    }
    return (await response.json()) as HNUser | null;
  } catch (error) {
    console.error(`Error fetching user ${userId}:`, error);
    return null;
  }
}

/**
 * Fetch story IDs by type
 */
export async function getStoryIds(
  type: 'topstories' | 'newstories' | 'beststories' | 'askstories' | 'showstories' | 'jobstories'
): Promise<number[]> {
  try {
    const response = await fetch(`${BASE_URL}/${type}.json`);
    if (!response.ok) {
      return [];
    }
    return (await response.json()) as number[];
  } catch (error) {
    console.error(`Error fetching ${type}:`, error);
    return [];
  }
}

/**
 * Fetch max item ID
 */
export async function getMaxItem(): Promise<number> {
  try {
    const response = await fetch(`${BASE_URL}/maxitem.json`);
    if (!response.ok) {
      return 0;
    }
    return (await response.json()) as number;
  } catch (error) {
    console.error('Error fetching max item:', error);
    return 0;
  }
}

/**
 * Fetch recent updates
 */
export async function getUpdates(): Promise<HNUpdates> {
  try {
    const response = await fetch(`${BASE_URL}/updates.json`);
    if (!response.ok) {
      return { items: [], profiles: [] };
    }
    return (await response.json()) as HNUpdates;
  } catch (error) {
    console.error('Error fetching updates:', error);
    return { items: [], profiles: [] };
  }
}

/**
 * Fetch multiple items by IDs
 */
export async function getItems(itemIds: number[]): Promise<HNItem[]> {
  const items = await Promise.all(itemIds.map(id => getItem(id)));
  return items.filter((item): item is HNItem => item !== null);
}

