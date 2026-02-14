---
sidebar_position: 2
sidebar_label: Python
---

# Python コーディング規約

本プロジェクトの Python コードは、[PEP 8](https://peps.python.org/pep-0008/)（Python の公式スタイルガイド）をベースにし、チーム内で一貫したスタイルを保つために以下のルールに従います。共通の命名規約については [共通規約](./common-naming.md) も参照してください。

---

## 基本方針

次の 4 つの目標を重視します。

| 方針       | 説明                                                      |
| ---------- | --------------------------------------------------------- |
| **正確性** | 複数回の編集後も、コードが堅牢で正しく動作すること        |
| **学習**   | Python の機能と PEP 8 を習得しやすいガイドラインであること |
| **一貫性** | プロジェクト全体で同じスタイルに揃えること                |
| **可読性** | 読み手にとって分かりやすいコードを書くこと                |

---

## 名前付け規則

### 命名規約一覧

| 要素             | 規則                      | 例                          |
| ---------------- | ------------------------- | --------------------------- |
| クラス           | PascalCase（CapWords）    | `UserService`               |
| 関数             | snake_case                | `get_user_by_id`            |
| メソッド         | snake_case                | `save_changes`              |
| 変数             | snake_case                | `item_count`                |
| 仮引数           | snake_case                | `user_id`、`first_name`     |
| 定数             | UPPER_SNAKE_CASE          | `MAX_RETRY_COUNT`           |
| モジュール       | 短い snake_case           | `user_service`              |
| パッケージ       | 短い snake_case           | `utils`、`models`           |
| 例外クラス       | PascalCase + `Error` 等   | `ValueError`、`UserNotFound` |
| プライベート識別子 | `_` プレフィックス        | `_internal_cache`           |
| 型変数           | PascalCase（`T` 等）      | `T`、`TKey`                 |
| ファイル名       | snake_case                | `user_service.py`           |
| ディレクトリ名   | snake_case                | `services`、`view_models`   |

### 各規約の詳細

以下、表の各行について説明と具体例を示します。

#### クラス

クラスは名詞または名詞句で命名し、PascalCase（CapWords）を使用します。役割が分かる名前を付けます。

```python
class UserService:
    pass

class OrderProcessor:
    pass

class HttpClientWrapper:
    pass
```

#### 関数・メソッド

関数とメソッドは snake_case で、動詞または動詞句で命名します。共通規約の [メソッド・関数の命名](./common-naming.md#メソッド関数の命名) を参照してください。

```python
def get_user_by_id(user_id: int) -> User | None:
    pass

def save_changes(self) -> None:
    pass

def validate_input(self, value: str) -> bool:
    pass
```

#### 変数・仮引数

変数と仮引数は snake_case で、意味が分かる名前を付けます。

```python
def create_user(first_name: str, last_name: str, age: int) -> User:
    item_count = 0
    user_name = get_user_name()
    return User(first_name=first_name, last_name=last_name, age=age)
```

#### 定数

定数は UPPER_SNAKE_CASE で、モジュールレベルまたはクラス内で定義します。

```python
MAX_RETRY_COUNT = 3
DEFAULT_FORMAT = "yyyy-MM-dd"
SECONDS_PER_DAY = 86400
```

#### モジュール・パッケージ

モジュールとパッケージは短い snake_case で、意図が分かる名前を使います。

```text
user_service.py
order_processor.py
utils/
models/
```

#### 例外クラス

例外クラスは PascalCase で、`Error` や `Exception` のサフィックスを用いることが多いです。

```python
class UserNotFoundError(Exception):
    pass

class ValidationError(Exception):
    pass
```

#### プライベート識別子

「内部用」であることを示すには、先頭にアンダースコア 1 つを付けます。強く非推奨の場合は 2 つ使うこともあります。

```python
def _internal_helper() -> None:
    pass

class MyClass:
    def __init__(self) -> None:
        self._cache: dict[str, str] = {}
```

#### 型変数

型変数は PascalCase で、`T` や `TKey` などの名前を使います。

```python
from typing import TypeVar

T = TypeVar("T")
TKey = TypeVar("TKey")
TValue = TypeVar("TValue")
```

#### ファイル名

Python のファイル名は snake_case で、そのファイルのメインの内容を表す名前と一致させます。

```text
user_service.py
order_repository.py
config_loader.py
```

#### ディレクトリ名

ディレクトリ（パッケージ）名は snake_case で、単数形・複数形はプロジェクトで統一します。

```text
services/
models/
view_models/
utils/
```

### 識別子の基本ルール

- 名前は意味が分かるものにする
- 略語は避け、必要な場合は一般的な略語（`id`、`url` など）に限る
- ブール値は `is`、`has`、`can` などで Yes/No が分かる形にする（[共通規約](./common-naming.md#ブール値の命名) 参照）

---

## コードの書式

### インデント・スペース

- **インデント**: スペース 4 つ（タブは使用しない）
- **1 行の長さ**: 原則 88 文字以内（[Ruff](https://docs.astral.sh/ruff/) のデフォルト。PEP 8 の 79 文字も可）
- 演算子の前後にスペースを入れる: `x + y`、`a == b`
- カンマの後にはスペースを入れる: `func(a, b, c)`

### 空行

- トップレベルの関数・クラス定義の間に 2 行空ける
- クラス内のメソッドの間に 1 行空ける
- 論理的なブロックの区切りに 1 行空ける

```python
import os


def top_level_function() -> None:
    pass


class MyClass:
    def method_one(self) -> None:
        pass

    def method_two(self) -> None:
        pass
```

### 引用符

- 文字列の引用符は `"` と `'` をプロジェクトで統一する（PEP 8 ではどちらでも可）
- 同じ文字列内に `'` が含まれる場合は `"` を使うなど、エスケープを避けられる方を選ぶ

---

## インポート

### 並び順

1. 標準ライブラリ
2. サードパーティライブラリ
3. ローカル・アプリケーション固有のインポート

各グループの間に空行を 1 行入れます。グループ内はアルファベット順に並べます。

```python
import os
from pathlib import Path

import requests
from pydantic import BaseModel

from my_project.models import User
from my_project.utils import get_config
```

### import の形式

- 絶対インポートを推奨
- `from module import *` は避ける
- 1 行が長くなりすぎる場合は括弧で複数行に分ける

```python
from my_project.services import (
    UserService,
    OrderService,
    PaymentService,
)
```

---

## 型ヒント

- Python 3.9 以降では組み込みの `list`、`dict` などをそのまま使う（`List`、`Dict` は不要）
- 公開 API には型ヒントを付けることを推奨
- 戻り値が `None` の場合は `-> None` を明示する

```python
def get_user(user_id: int) -> User | None:
    pass

def process_items(items: list[str]) -> dict[str, int]:
    pass

def save() -> None:
    pass
```

### 複雑な型

`typing` モジュールを必要に応じて使用します。

```python
from typing import TypeVar

T = TypeVar("T")

def first(items: list[T]) -> T | None:
    return items[0] if items else None
```

---

## ドキュメント文字列（docstring）

docstring は [Google スタイル](https://google.github.io/styleguide/pyguide.html#38-comments-and-docstrings) で統一します。公開モジュール、クラス、関数、メソッドには docstring を付けます。

### 基本ルール

| ルール               | 説明                                                                 |
| -------------------- | -------------------------------------------------------------------- |
| 要約行               | 最初の 1 行で概要を述べる。命令形で書く（「〜する」で終える）        |
| 1 行 docstring       | 句点（。）は付けない                                                 |
| 複数行 docstring     | 要約行の直後に空行を入れ、セクションごとに空行で区切る               |
| 句読点               | 日本語の場合は日本語の句読点を使う。各説明文は句点で終える           |
| 型ヒントとの関係     | 型ヒントを付けている場合は、Args に型を重ねて書く必要はない          |

### 1 行 docstring

1 行で説明できる場合は、`"""説明。"""` の形式で簡潔に書きます。末尾に句点は付けません。

```python
def calculate_total(items: list[Item]) -> int:
    """アイテムの合計金額を計算する。"""
    return sum(item.price for item in items)
```

### 複数行 docstring の構造

複数行 docstring は次の順序で構成します。

1. **要約行** — 1 行で何をするか説明（命令形）
2. **空行**
3. **詳細説明**（必要に応じて）— 要約で足りない補足
4. **セクション** — 以下のいずれかを必要に応じて記載

```
"""要約行（命令形で書く）。

必要なら詳細説明をここに書く。

Args:
    仮引数名: 説明。

Returns:
    戻り値の説明。

Raises:
    例外名: 発生する条件。
"""
```

### セクション一覧

| セクション | 用途                                           | 記載する場面                       |
| ---------- | ---------------------------------------------- | ---------------------------------- |
| Args       | 仮引数の説明                                   | 関数・メソッドに仮引数がある場合   |
| Returns    | 戻り値の説明                                   | 戻り値がある場合                   |
| Raises     | 送出する例外と発生条件                         | 例外を送出する場合                 |
| Yields     | ジェネレータが yield する値の説明              | ジェネレータ関数の場合             |
| Attributes | クラスの属性の説明                             | クラスに属性がある場合             |
| Example    | 使用例（オプション）                           | 挙動が分かりにくい場合             |

### Args（仮引数）

- 仮引数名の後にコロンとスペースを置き、説明を書く
- `self`、`cls` は記載しない
- 型ヒントがある場合は型を Args に重ねて書かなくてよい

```python
def get_user_by_id(user_id: int, include_deleted: bool = False) -> User | None:
    """ユーザー ID でユーザーを取得する。

    Args:
        user_id: ユーザー ID。
        include_deleted: True の場合、削除済みユーザーも含めて検索する。デフォルトは False。

    Returns:
        見つかったユーザー。存在しない場合は None。
    """
    pass
```

### Returns（戻り値）

- 戻り値の内容や意味を説明する
- 戻り値がない（`None` を返す）場合は `Returns` セクションを省略できる

```python
def parse_config(path: Path) -> dict[str, Any]:
    """設定ファイルをパースして辞書で返す。

    Args:
        path: 設定ファイルのパス。

    Returns:
        パース結果の辞書。キーは設定名、値は設定値。
    """
    pass
```

### Raises（例外）

- 送出する例外クラスと、その例外が発生する条件を書く
- API の利用者が知るべき例外のみ記載する（内部用の例外は不要なこともある）

```python
def connect_to_port(minimum: int) -> int:
    """利用可能な次のポートに接続する。

    Args:
        minimum: 1024 以上のポート番号。

    Returns:
        割り当てられたポート番号。

    Raises:
        ValueError: minimum が 1024 未満の場合。
        ConnectionError: 利用可能なポートが見つからない場合。
    """
    if minimum < 1024:
        raise ValueError(f"ポートは 1024 以上にしてください: {minimum}")
    # ...
```

### Yields（ジェネレータ）

- ジェネレータ関数では `Returns` の代わりに `Yields` を使う

```python
def read_lines(path: Path):
    """ファイルを 1 行ずつ読み込むジェネレータ。

    Args:
        path: 読み込むファイルのパス。

    Yields:
        ファイルの各行（末尾の改行は除去済み）。
    """
    with path.open() as f:
        for line in f:
            yield line.rstrip("\n")
```

### Attributes（クラス属性）

- クラスのパブリック属性を説明する
- クラス docstring 内に書くか、属性定義の直前にインラインで書く

```python
class User:
    """ユーザーを表すクラス。

    Attributes:
        id: ユーザー ID。
        name: ユーザー名。
        email: メールアドレス。
    """

    def __init__(self, id: int, name: str, email: str) -> None:
        self.id = id
        self.name = name
        self.email = email
```

### モジュール docstring

- ファイル先頭に、モジュールの目的や主要な機能を 1〜2 行で書く

```python
"""ユーザー管理のサービス層を提供するモジュール。

UserService による CRUD 操作、認証まわりを扱う。
"""
```

### オーバーライドメソッド

- 親クラスのメソッドをオーバーライドし、挙動が変わらない場合は docstring を省略してよい
- 挙動が変わる場合は、変更点を docstring に書く

```python
class Child(Parent):
    def process(self, data: str) -> Result:
        # 親と同じ挙動のため docstring 省略可
        return super().process(data)
```

---

## 言語機能の利用

### None チェック

- `is None` / `is not None` を使う（`== None` は避ける）

```python
if user is None:
    return default_value

if value is not None:
    process(value)
```

### 文字列フォーマット

- f-string を推奨（Python 3.6+）
- `%` 形式や `.format()` はレガシーコードでのみ使用

```python
name = "Alice"
message = f"Hello, {name}!"
```

### リスト・辞書の操作

- リスト内包表記や辞書内包表記を適宜利用する
- 1 行で収まらない場合は複数行に分けて可読性を保つ

```python
squares = [x**2 for x in range(10)]
user_map = {u.id: u for u in users}

filtered = [
    item
    for item in items
    if item.is_active and item.count > 0
]
```

### コンテキストマネージャ

- リソースの取得・解放には `with` 文を使う

```python
with open("file.txt") as f:
    content = f.read()
```

### パス操作

- `pathlib.Path` を推奨（`os.path` より型安全で扱いやすい）

```python
from pathlib import Path

config_path = Path(__file__).parent / "config.yaml"
```

---

## その他の推奨事項

### ファイルの構成

- 1 ファイルに 1 つの主要なクラスまたは機能を持たせることを推奨
- ファイルが長くなりすぎる場合は責務ごとに分割する

### 仮想環境

- プロジェクトごとに仮想環境（venv など）を用意する
- [Python のインストール](../setup-environment/setup-python) を参照

### リンター・フォーマッター

- **Ruff** の利用を推奨（リンターとフォーマッターを統合）
- `pyproject.toml` で設定を共有する

---

## pyproject.toml による規約の自動適用

コーディング規約をエディタ・CI で自動適用するために、`pyproject.toml` で Ruff を設定します。

### 推奨設定例（Ruff）

Ruff はリンターとフォーマッターを統合したツールで、チェックとフォーマットを一括で実行できます。

```toml
[project]
name = "my-project"
version = "0.1.0"
requires-python = ">=3.11"

[tool.ruff]
line-length = 88
target-version = "py311"
select = [
    "E",      # pycodestyle errors
    "W",      # pycodestyle warnings
    "F",      # Pyflakes
    "I",      # isort
    "B",      # flake8-bugbear
    "C4",     # flake8-comprehensions
    "UP",     # pyupgrade
]
ignore = [
    "E501",   # 行の長さ（Ruff のフォーマッターに任せる）
]

[tool.ruff.format]
quote-style = "double"
```

### 拡張機能のインストール

VSCode で Python 開発を行う場合は、以下の拡張機能をインストールしてください。

- **Python**（`ms-python.python`）
- **Ruff**（`charliermarsh.ruff`）または **Pylance**（`ms-python.vscode-pylance`）

インストール手順は [エディタ/IDE のインストール](../setup-environment/setup-editor) を参照してください。

---

## 参考リンク

- [PEP 8 – Style Guide for Python Code](https://peps.python.org/pep-0008/)
- [PEP 484 – Type Hints](https://peps.python.org/pep-0484/)
- [Ruff – 高速な Python リンター・フォーマッター](https://docs.astral.sh/ruff/)
- [Google Python Style Guide](https://google.github.io/styleguide/pyguide.html)
