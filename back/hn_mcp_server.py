from __future__ import annotations

import json
from typing import Any, Literal

from mcp.server.fastmcp import Context, FastMCP

import hn_api


mcp = FastMCP(
    name="Hacker News",
    instructions=(
        "공식 Firebase 기반 Hacker News v0 API에 접근하여 스토리, 아이템, 사용자 정보를 제공합니다. "
        "리소스 URI 스킴: hn://item/{id}, hn://user/{user_id}, hn://stories/{kind}"
    ),
    website_url="https://github.com/modelcontextprotocol/python-sdk",
)


@mcp.tool(title="HN: 아이템 조회")
def hn_get_item(item_id: int) -> dict[str, Any]:
    """아이템 ID로 Hacker News 아이템 JSON을 반환합니다."""
    return hn_api.get_item(item_id)


@mcp.tool(title="HN: 사용자 조회")
def hn_get_user(user_id: str) -> dict[str, Any]:
    """사용자 ID로 Hacker News 사용자 JSON을 반환합니다."""
    return hn_api.get_user(user_id)


@mcp.tool(title="HN: 스토리 ID 목록")
def hn_list_story_ids(
    kind: Literal["topstories", "newstories", "beststories", "askstories", "showstories", "jobstories"] = "topstories",
    limit: int = 10,
) -> dict[str, list[int]]:
    """
    지정한 종류(kind)의 스토리 ID 목록을 반환합니다.
    - kind: topstories/newstories/beststories/askstories/showstories/jobstories
    - limit: 앞에서부터 최대 limit개
    """
    ids = hn_api.list_ids(kind)
    if limit > 0:
        ids = ids[:limit]
    return {"ids": ids}


@mcp.tool(title="HN: 스토리와 상세")
def hn_list_stories_with_items(
    kind: Literal["topstories", "newstories", "beststories", "askstories", "showstories", "jobstories"] = "topstories",
    limit: int = 10,
) -> dict[str, Any]:
    """
    지정한 종류(kind)의 스토리 ID와 각 아이템 상세를 함께 반환합니다.
    - kind: topstories/newstories/beststories/askstories/showstories/jobstories
    - limit: 앞에서부터 최대 limit개
    """
    ids = hn_api.list_ids(kind)
    if limit > 0:
        ids = ids[:limit]
    items = [hn_api.get_item(i) for i in ids]
    return {"ids": ids, "items": items}


@mcp.tool(title="HN: 업데이트(변경된 아이템/프로필)")
def hn_updates() -> dict[str, Any]:
    """최근 변경된 아이템과 프로필 목록을 반환합니다."""
    return hn_api.get_updates()


@mcp.resource("hn://item/{item_id}", title="HN 아이템")
def res_item(item_id: str) -> str:
    """리소스: hn://item/{id}"""
    data = hn_api.get_item(int(item_id))
    return json.dumps(data, ensure_ascii=False, separators=(",", ":"))


@mcp.resource("hn://user/{user_id}", title="HN 사용자")
def res_user(user_id: str) -> str:
    """리소스: hn://user/{user_id}"""
    data = hn_api.get_user(user_id)
    return json.dumps(data, ensure_ascii=False, separators=(",", ":"))


@mcp.resource("hn://stories/{kind}", title="HN 스토리 ID 목록")
def res_story_ids(kind: Literal["topstories", "newstories", "beststories", "askstories", "showstories", "jobstories"]) -> str:
    """리소스: hn://stories/{kind} — 해당 종류의 스토리 ID 배열 JSON"""
    data = hn_api.list_ids(kind)
    return json.dumps(data, ensure_ascii=False, separators=(",", ":"))


def main() -> None:
    mcp.run()


if __name__ == "__main__":
    main()


