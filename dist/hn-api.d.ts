/**
 * Hacker News API Client
 * Base URL: https://hacker-news.firebaseio.com/v0/
 */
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
export declare function getItem(itemId: number): Promise<HNItem | null>;
/**
 * Fetch a user by ID
 */
export declare function getUser(userId: string): Promise<HNUser | null>;
/**
 * Fetch story IDs by type
 */
export declare function getStoryIds(type: 'topstories' | 'newstories' | 'beststories' | 'askstories' | 'showstories' | 'jobstories'): Promise<number[]>;
/**
 * Fetch max item ID
 */
export declare function getMaxItem(): Promise<number>;
/**
 * Fetch recent updates
 */
export declare function getUpdates(): Promise<HNUpdates>;
/**
 * Fetch multiple items by IDs
 */
export declare function getItems(itemIds: number[]): Promise<HNItem[]>;
//# sourceMappingURL=hn-api.d.ts.map