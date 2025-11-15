import json
import urllib.error
import urllib.request
from typing import Any

BASE_URL = "https://hacker-news.firebaseio.com/v0"
DEFAULT_TIMEOUT_SEC = 15


def _http_get_json(path: str) -> Any:
    url = f"{BASE_URL}{path}.json"
    req = urllib.request.Request(url, headers={"User-Agent": "hn-mcp-server/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=DEFAULT_TIMEOUT_SEC) as resp:
            if resp.status != 200:
                raise RuntimeError(f"HTTP {resp.status} for {url}")
            data = resp.read()
            return json.loads(data.decode("utf-8"))
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"HTTPError {e.code} for {url}") from e
    except urllib.error.URLError as e:
        raise RuntimeError(f"URLError for {url}: {e.reason}") from e


def get_item(item_id: int) -> dict[str, Any]:
    return _http_get_json(f"/item/{int(item_id)}")


def get_user(user_id: str) -> dict[str, Any]:
    return _http_get_json(f"/user/{user_id}")


def list_ids(kind: str) -> list[int]:
    # kind in {"topstories","newstories","beststories","askstories","showstories","jobstories"}
    data = _http_get_json(f"/{kind}")
    if not isinstance(data, list):
        raise RuntimeError(f"Unexpected response for {kind}")
    return [int(x) for x in data]


def get_updates() -> dict[str, Any]:
    return _http_get_json("/updates")


