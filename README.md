# Hacker News MCP Server

Hacker News API를 사용하는 Model Context Protocol (MCP) 서버입니다.

## 설치

```bash
npm install
```

## 빌드

```bash
npm run build
```

## 실행

### 개발 모드 (TypeScript 직접 실행)

```bash
npm run dev
```

### 프로덕션 모드

```bash
npm run build
npm start
```

## Cursor MCP 설정

`.cursor/mcp.json` 파일에 다음을 추가하세요:

```json
{
  "mcpServers": {
    "hacker-news": {
      "command": "node",
      "args": [
        "/Users/azullcarrot/Documents/GitHub/MCP/MCP-Python/dist/server.js"
      ]
    }
  }
}
```

또는 개발 모드로 실행하려면:

```json
{
  "mcpServers": {
    "hacker-news": {
      "command": "npm",
      "args": [
        "run",
        "dev"
      ],
      "cwd": "/Users/azullcarrot/Documents/GitHub/MCP/MCP-Python"
    }
  }
}
```

또는 `tsx`를 직접 사용:

```json
{
  "mcpServers": {
    "hacker-news": {
      "command": "npx",
      "args": [
        "-y",
        "tsx",
        "/Users/azullcarrot/Documents/GitHub/MCP/MCP-Python/src/server.ts"
      ]
    }
  }
}
```

## 제공 기능

### Tools

1. **get_item** - 아이템 ID로 Hacker News 아이템 가져오기
2. **get_user** - 사용자명으로 사용자 프로필 가져오기
3. **list_stories** - 스토리 타입별 ID 목록 가져오기
4. **get_stories** - 스토리 타입별 상세 정보 가져오기
5. **get_max_item** - 최대 아이템 ID 가져오기
6. **get_updates** - 최근 변경된 아이템 및 프로필 가져오기

### Resources

1. **hn://item/{itemId}** - 특정 아이템 리소스
2. **hn://user/{userId}** - 특정 사용자 리소스
3. **hn://stories/{type}** - 스토리 타입별 ID 목록 리소스
   - 타입: `topstories`, `newstories`, `beststories`, `askstories`, `showstories`, `jobstories`

## API 참고

이 서버는 [Hacker News Firebase API](https://github.com/HackerNews/API)를 사용합니다.

- Base URL: `https://hacker-news.firebaseio.com/v0/`
- Rate limit: 없음

## 라이선스

MIT

