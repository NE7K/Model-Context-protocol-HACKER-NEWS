#!/usr/bin/env node
import { McpServer, ResourceTemplate } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { getItem, getUser, getStoryIds, getMaxItem, getUpdates, getItems } from './hn-api.js';
// Create MCP server
const server = new McpServer({
    name: 'hacker-news',
    version: '1.0.0'
});
// ==================== Tools ====================
// Get item by ID
server.registerTool('get_item', {
    title: 'Get Hacker News Item',
    description: 'Fetch a Hacker News item (story, comment, job, etc.) by its ID',
    inputSchema: {
        itemId: z.number().describe('The item ID to fetch')
    },
    outputSchema: {
        item: z.any().optional(),
        found: z.boolean()
    }
}, async ({ itemId }) => {
    const item = await getItem(itemId);
    const output = {
        item: item || undefined,
        found: item !== null
    };
    return {
        content: [
            {
                type: 'text',
                text: item
                    ? JSON.stringify(item, null, 2)
                    : `Item ${itemId} not found`
            }
        ],
        structuredContent: output
    };
});
// Get user by ID
server.registerTool('get_user', {
    title: 'Get Hacker News User',
    description: 'Fetch a Hacker News user profile by username',
    inputSchema: {
        userId: z.string().describe('The username to fetch')
    },
    outputSchema: {
        user: z.any().optional(),
        found: z.boolean()
    }
}, async ({ userId }) => {
    const user = await getUser(userId);
    const output = {
        user: user || undefined,
        found: user !== null
    };
    return {
        content: [
            {
                type: 'text',
                text: user
                    ? JSON.stringify(user, null, 2)
                    : `User ${userId} not found`
            }
        ],
        structuredContent: output
    };
});
// List story IDs
server.registerTool('list_stories', {
    title: 'List Story IDs',
    description: 'Get a list of story IDs by type (top, new, best, ask, show, job)',
    inputSchema: {
        type: z
            .enum(['topstories', 'newstories', 'beststories', 'askstories', 'showstories', 'jobstories'])
            .describe('The type of stories to fetch'),
        limit: z.number().optional().describe('Maximum number of IDs to return (default: all)')
    },
    outputSchema: {
        storyIds: z.array(z.number()),
        count: z.number()
    }
}, async ({ type, limit }) => {
    const storyIds = await getStoryIds(type);
    const limitedIds = limit ? storyIds.slice(0, limit) : storyIds;
    const output = {
        storyIds: limitedIds,
        count: limitedIds.length
    };
    return {
        content: [
            {
                type: 'text',
                text: JSON.stringify(output, null, 2)
            }
        ],
        structuredContent: output
    };
});
// Get stories with full item data
server.registerTool('get_stories', {
    title: 'Get Stories with Details',
    description: 'Fetch full story details for a story type',
    inputSchema: {
        type: z
            .enum(['topstories', 'newstories', 'beststories', 'askstories', 'showstories', 'jobstories'])
            .describe('The type of stories to fetch'),
        limit: z.number().optional().describe('Maximum number of stories to return (default: 10)')
    },
    outputSchema: {
        stories: z.array(z.any()),
        count: z.number()
    }
}, async ({ type, limit = 10 }) => {
    const storyIds = await getStoryIds(type);
    const limitedIds = storyIds.slice(0, limit);
    const items = await getItems(limitedIds);
    const output = {
        stories: items,
        count: items.length
    };
    return {
        content: [
            {
                type: 'text',
                text: JSON.stringify(output, null, 2)
            }
        ],
        structuredContent: output
    };
});
// Get max item ID
server.registerTool('get_max_item', {
    title: 'Get Max Item ID',
    description: 'Get the current maximum item ID on Hacker News',
    inputSchema: {},
    outputSchema: {
        maxItemId: z.number()
    }
}, async () => {
    const maxItemId = await getMaxItem();
    const output = { maxItemId };
    return {
        content: [
            {
                type: 'text',
                text: `Max item ID: ${maxItemId}`
            }
        ],
        structuredContent: output
    };
});
// Get updates
server.registerTool('get_updates', {
    title: 'Get Recent Updates',
    description: 'Get recently changed items and profiles',
    inputSchema: {},
    outputSchema: {
        items: z.array(z.number()),
        profiles: z.array(z.string()),
        itemCount: z.number(),
        profileCount: z.number()
    }
}, async () => {
    const updates = await getUpdates();
    const output = {
        items: updates.items,
        profiles: updates.profiles,
        itemCount: updates.items.length,
        profileCount: updates.profiles.length
    };
    return {
        content: [
            {
                type: 'text',
                text: JSON.stringify(output, null, 2)
            }
        ],
        structuredContent: output
    };
});
// ==================== Resources ====================
// Item resource
server.registerResource('item', new ResourceTemplate('hn://item/{itemId}', { list: undefined }), {
    title: 'Hacker News Item',
    description: 'A Hacker News item (story, comment, job, etc.)',
    mimeType: 'application/json'
}, async (uri, { itemId }) => {
    const itemIdStr = Array.isArray(itemId) ? itemId[0] : itemId;
    const itemIdNum = parseInt(itemIdStr, 10);
    if (isNaN(itemIdNum)) {
        return {
            contents: [
                {
                    uri: uri.href,
                    text: `Invalid item ID: ${itemIdStr}`
                }
            ]
        };
    }
    const item = await getItem(itemIdNum);
    if (!item) {
        return {
            contents: [
                {
                    uri: uri.href,
                    text: `Item ${itemIdStr} not found`
                }
            ]
        };
    }
    return {
        contents: [
            {
                uri: uri.href,
                text: JSON.stringify(item, null, 2),
                mimeType: 'application/json'
            }
        ]
    };
});
// User resource
server.registerResource('user', new ResourceTemplate('hn://user/{userId}', { list: undefined }), {
    title: 'Hacker News User',
    description: 'A Hacker News user profile',
    mimeType: 'application/json'
}, async (uri, { userId }) => {
    const userIdStr = Array.isArray(userId) ? userId[0] : userId;
    const user = await getUser(userIdStr);
    if (!user) {
        return {
            contents: [
                {
                    uri: uri.href,
                    text: `User ${userIdStr} not found`
                }
            ]
        };
    }
    return {
        contents: [
            {
                uri: uri.href,
                text: JSON.stringify(user, null, 2),
                mimeType: 'application/json'
            }
        ]
    };
});
// Stories resource
server.registerResource('stories', new ResourceTemplate('hn://stories/{type}', { list: undefined }), {
    title: 'Hacker News Stories',
    description: 'List of story IDs by type (topstories, newstories, beststories, askstories, showstories, jobstories)',
    mimeType: 'application/json'
}, async (uri, { type }) => {
    const typeStr = Array.isArray(type) ? type[0] : type;
    const validTypes = ['topstories', 'newstories', 'beststories', 'askstories', 'showstories', 'jobstories'];
    if (!validTypes.includes(typeStr)) {
        return {
            contents: [
                {
                    uri: uri.href,
                    text: `Invalid story type: ${typeStr}. Valid types: ${validTypes.join(', ')}`
                }
            ]
        };
    }
    const storyIds = await getStoryIds(typeStr);
    return {
        contents: [
            {
                uri: uri.href,
                text: JSON.stringify(storyIds, null, 2),
                mimeType: 'application/json'
            }
        ]
    };
});
// ==================== Main ====================
async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error('Hacker News MCP server running on stdio');
}
main().catch(error => {
    console.error('Fatal error:', error);
    process.exit(1);
});
//# sourceMappingURL=server.js.map