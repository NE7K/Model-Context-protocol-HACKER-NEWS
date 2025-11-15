# Hacker News MCP 서버 (Python)

이 저장소에는 Hacker News 데이터를 가져오는 MCP 서버 구현이 포함되어 있습니다.  
공식 Firebase 기반 HN v0 API를 사용하며, MCP Python SDK의 FastMCP를 활용합니다.

## 의존성 설치

- uv 사용:

```bash
uv add "mcp[cli]"
```

- 또는 pip 사용:

```bash
pip install "mcp[cli]"
```

이 프로젝트 루트에는 `requirements.txt`도 제공됩니다:

```bash
pip install -r requirements.txt
```

## 파일 구성

- `hn_api.py`: Hacker News v0 API 호출 유틸
- `hn_mcp_server.py`: MCP 서버 엔트리, 도구/리소스 정의
- `mcp.md`, `hacker news.md`: 참고 문서

## 실행 방법

### 1) 개발용(MCP Inspector)

```bash
uv run mcp dev hn_mcp_server.py
```

또는

```bash
python -m pip install "mcp[cli]"  # 최초 1회
uv run mcp dev hn_mcp_server.py
```

### 2) Claude Desktop에 설치

```bash
uv run mcp install hn_mcp_server.py
# 서버 이름 지정
uv run mcp install hn_mcp_server.py --name "Hacker News"
```

### 3) 직접 실행(stdio)

```bash
python hn_mcp_server.py
# 또는
uv run mcp run hn_mcp_server.py
```

## 제공 기능

### 도구(Tools)
- `HN: 아이템 조회 (hn_get_item)`: 특정 아이템 ID의 JSON 반환
- `HN: 사용자 조회 (hn_get_user)`: 특정 사용자 ID의 JSON 반환
- `HN: 스토리 ID 목록 (hn_list_story_ids)`: top/new/best/ask/show/job 스토리 ID 배열
- `HN: 스토리와 상세 (hn_list_stories_with_items)`: 위 스토리 ID들과 해당 아이템 상세를 함께 반환
- `HN: 업데이트 (hn_updates)`: `/v0/updates`의 변경된 아이템/프로필 목록

### 리소스(Resources)
- `hn://item/{id}`: 아이템 JSON
- `hn://user/{user_id}`: 사용자 JSON
- `hn://stories/{kind}`: 지정한 종류(kind)의 스토리 ID 배열  
  kind ∈ { `topstories`, `newstories`, `beststories`, `askstories`, `showstories`, `jobstories` }

## 참고

- MCP Python SDK 가이드: `mcp.md`
- Hacker News API 개요: `hacker news.md`


