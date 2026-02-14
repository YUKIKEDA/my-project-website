---
sidebar_position: 3
sidebar_label: C++
---

# C++ コーディング規約

本プロジェクトの C++ コードは、[Google C++ Style Guide](https://google.github.io/styleguide/cppguide.html) をベースにし、チーム内で一貫したスタイルを保つために以下のルールに従います。共通の命名規約については [共通規約](./common-naming.md) も参照してください。

---

## 基本方針

次の 4 つの目標を重視します。

| 方針       | 説明                                                              |
| ---------- | ----------------------------------------------------------------- |
| **正確性** | 複数回の編集後も、コードが堅牢で正しく動作すること                |
| **学習**   | C++ の機能とモダン C++ の慣例を習得しやすいガイドラインであること |
| **一貫性** | プロジェクト全体で同じスタイルに揃えること                        |
| **可読性** | 読み手にとって分かりやすいコードを書くこと                        |

---

## 名前付け規則

### 命名規約一覧

| 要素                         | 規則                          | 例                                  |
| ---------------------------- | ----------------------------- | ----------------------------------- |
| クラス                       | PascalCase                    | `UserService`                       |
| 構造体                       | PascalCase                    | `Point`                             |
| 列挙型                       | PascalCase                    | `OrderStatus`                       |
| 列挙型のメンバ               | PascalCase                    | `Pending`、`Processing`             |
| 名前空間                     | snake_case（小文字）          | `my_project`、`services`            |
| 関数                         | snake_case                    | `get_user_by_id`                    |
| メソッド                     | snake_case                    | `save_changes`                      |
| 変数                         | snake_case                    | `item_count`                        |
| 仮引数                       | snake_case                    | `user_id`、`first_name`             |
| 定数（const 変数）           | kPascalCase                   | `kMaxRetryCount`、`kDefaultTimeout` |
| マクロ                       | UPPER_SNAKE_CASE              | `MAX_BUFFER_SIZE`                   |
| プライベートメンバ           | snake*case + 末尾 `*`         | `user_name_`、`count_`              |
| グローバル変数               | `g_` プレフィックス（非推奨） | `g_total_count`                     |
| 型パラメータ（テンプレート） | PascalCase（`T` 等）          | `T`、`TKey`                         |
| ヘッダファイル               | snake_case                    | `user_service.hpp`                  |
| ソースファイル               | snake_case                    | `user_service.cpp`                  |
| ディレクトリ名               | snake_case                    | `services`、`view_models`           |

### 各規約の詳細

以下、表の各行について説明と具体例を示します。

#### クラス

クラスは名詞または名詞句で命名し、PascalCase を使用します。役割が分かる名前を付けます。

```cpp
class UserService { };
class OrderProcessor { };
class HttpClientWrapper { };
```

#### 構造体

構造体もクラスと同様に PascalCase で、名詞で命名します。データの集合を示す場合は struct、振る舞いを持つ場合は class を使い分けます。

```cpp
struct Point {
    int x;
    int y;
};

struct DateRange {
    std::chrono::system_clock::time_point start;
    std::chrono::system_clock::time_point end;
};
```

#### 列挙型

列挙型は `enum class` を推奨し、PascalCase で単数形の名詞で命名します。

```cpp
enum class OrderStatus {
    Pending,
    Processing,
    Shipped,
    Delivered
};

enum class LogLevel {
    Debug,
    Info,
    Warning,
    Error
};
```

#### 名前空間

名前空間は snake_case（小文字）で、プロジェクト・モジュール名を表します。

```cpp
namespace my_project { }
namespace my_project::services { }  // C++17 の入れ子名前空間
```

#### 関数・メソッド

関数とメソッドは snake_case で、動詞または動詞句で命名します。共通規約の [メソッド・関数の命名](./common-naming.md#メソッド関数の命名) を参照してください。

```cpp
void save_changes();
User* get_user_by_id(int user_id);
bool validate_input(const std::string& value);
```

#### 変数・仮引数

変数と仮引数は snake_case で、意味が分かる名前を付けます。

```cpp
void create_user(const std::string& first_name,
                 const std::string& last_name,
                 int age) {
    int item_count = 0;
    std::string user_name = get_user_name();
}
```

#### 定数

定数は `k` プレフィックス付き PascalCase（kPascalCase）で統一します。

```cpp
const int kMaxRetryCount = 3;
const int kDefaultTimeout = 30;
constexpr int kBufferSize = 1024;
```

#### マクロ

マクロは UPPER_SNAKE_CASE で命名します。可能な限り `constexpr` や `inline` 関数で代用することを推奨します。

```cpp
#define MAX_BUFFER_SIZE 4096
#define UNUSED(x) (void)(x)
```

#### プライベートメンバ

クラスのプライベート・プロテクトメンバ変数には、末尾にアンダースコアを付けます。

```cpp
class UserService {
public:
    void set_name(const std::string& name);

private:
    std::string user_name_;
    int count_;
};
```

#### 型パラメータ（テンプレート）

テンプレートの型パラメータは PascalCase で、`T` や `TKey` などの名前を使います。

```cpp
template <typename T>
T get_first(const std::vector<T>& items);

template <typename TKey, typename TValue>
class Dictionary { };
```

#### ファイル名

ヘッダファイルとソースファイルは snake_case で、そのファイルのメインの内容を表す名前と一致させます。

```text
user_service.hpp
user_service.cpp
order_repository.hpp
order_repository.cpp
```

#### ディレクトリ名

ディレクトリ名は snake_case で、単数形・複数形はプロジェクトで統一します。

```text
services/
models/
include/
src/
```

### 識別子の基本ルール

- 名前は意味が分かるものにする
- 略語は避け、必要な場合は一般的な略語（`id`、`url` など）に限る
- ブール値は `is`、`has`、`can` などで Yes/No が分かる形にする（[共通規約](./common-naming.md#ブール値の命名) 参照）

---

## コードの書式

### インデント・スペース

- **インデント**: スペース 4 つ（タブは使用しない）
- **1 行の長さ**: 原則 100 文字以内（可読性を優先し、必要に応じて折り返す）
- 演算子の前後にスペースを入れる: `x + y`、`a == b`
- カンマの後にはスペースを入れる: `func(a, b, c)`

### ブレース（中括弧）

- `{` は同じ行の末尾に配置（K&R スタイル）
- 1 行で書ける `if` でも、複数文になる場合はブレースを省略しない

```cpp
if (condition) {
    do_something();
}

if (condition) {
    do_something();
    do_other_thing();
}
```

### 空行

- 論理的なブロックの区切りに 1 行空ける
- 関数・メソッドの間に 1 行空ける
- 過度な空行は避ける

---

## ヘッダファイルとインクルード

### インクルードガード

- `#pragma once` を推奨（モダンなコンパイラで広くサポート）
- 既存コードで `#ifndef`/`#define`/`#endif` を使っている場合は、プロジェクトで統一する

```cpp
#pragma once

namespace my_project {

class UserService { };

}  // namespace my_project
```

### インクルードの順序

1. 対応する `.hpp`（自身のヘッダ）
2. C 標準ライブラリ（`<cstdio>` など）
3. C++ 標準ライブラリ（`<vector>`、`<string>` など）
4. サードパーティライブラリ
5. プロジェクト内のヘッダ

各グループの間に空行を 1 行入れます。グループ内はアルファベット順に並べます。

```cpp
#include "user_service.hpp"

#include <memory>
#include <string>
#include <vector>

#include <fmt/core.h>

#include "config.hpp"
#include "repository.hpp"
```

### 前方宣言

- 可能な限り前方宣言を使い、ヘッダの依存を減らす

```cpp
#pragma once

#include <memory>

namespace my_project {

class User;  // 前方宣言

class UserService {
public:
    std::unique_ptr<User> get_user(int id);
};

}  // namespace my_project
```

---

## コメント・ドキュメント

公開 API には [Doxygen](https://www.doxygen.nl/manual/) 形式のコメントを付けます。以下のルールで記載します。

### 基本ルール

| ルール        | 説明                                                     |
| ------------- | -------------------------------------------------------- |
| @brief は必須 | すべての公開型・メンバーに `@brief` を付ける             |
| 文末の句点    | 各説明文は句点で終える                                   |
| @param の一致 | `@param` は仮引数名と一致させる                          |
| 記法の統一    | `///` または `/** */` のいずれかにプロジェクトで統一する |

### タグ一覧

| タグ     | 用途                                     | 記載する場面                         |
| -------- | ---------------------------------------- | ------------------------------------ |
| @brief   | 型またはメンバーの概要                   | すべての公開 API                     |
| @details | 補足説明（概要で足りない場合）           | 必要に応じて                         |
| @param   | 仮引数の説明                             | 関数・メソッドに仮引数がある場合     |
| @return  | 戻り値の説明                             | 戻り値がある関数                     |
| @throws  | 送出する例外と発生条件                   | 例外を送出する場合                   |
| @tparam  | テンプレートの型パラメータの説明         | テンプレートの型パラメータがある場合 |
| @note    | 注意事項                                 | 使用上の注意がある場合               |
| @warning | 警告                                     | 重要な注意事項がある場合             |
| @code    | 使用例のコードブロック開始               | 使用例を示す場合                     |
| @endcode | 使用例のコードブロック終了               | @code と対で使う                     |
| @see     | 関連項目                                 | クロスリファレンス                   |
| @sa      | 関連項目（@see の別名）                  | @see と同様                          |
| `///<`   | 行末インラインコメント（メンバ変数など） | 1 行で済む場合                       |

### @brief（概要）

- 1〜2 文で型またはメンバーの役割を説明する
- 命令形・現在形で書く（「〜する」「〜を返す」など）

```cpp
/// @brief ユーザー ID でユーザーを取得する。
std::unique_ptr<User> get_user_by_id(int user_id);

/// @brief ユーザー管理サービス。CRUD 操作を提供する。
class UserService { };
```

### @param（仮引数）

- 仮引数ごとに `@param 仮引数名 説明` を記載する
- 仮引数名は実際の仮引数と一致させる

```cpp
/// @brief 指定した ID のユーザーを取得する。
///
/// @param id ユーザー ID。
/// @param include_deleted true の場合、削除済みユーザーも含めて検索する。デフォルトは false。
/// @return 見つかったユーザー。存在しない場合は nullptr。
std::unique_ptr<User> get_by_id(int id, bool include_deleted = false);
```

### @return（戻り値）

- 戻り値の内容や意味を説明する
- `void` を返す関数では `@return` は不要

```cpp
/// @brief 設定ファイルをパースして辞書で返す。
///
/// @param path 設定ファイルのパス。
/// @return パース結果の辞書。キーは設定名、値は設定値。
std::unordered_map<std::string, std::string> parse_config(const std::string& path);
```

### @throws（例外）

- 送出する例外クラスと、その例外が発生する条件を書く
- API の利用者が知るべき例外のみ記載する

```cpp
/// @brief 利用可能な次のポートに接続する。
///
/// @param minimum 1024 以上のポート番号。
/// @return 割り当てられたポート番号。
/// @throws std::invalid_argument minimum が 1024 未満の場合。
/// @throws std::runtime_error 利用可能なポートが見つからない場合。
int connect_to_next_port(int minimum);
```

### @details（補足説明）

- 概要で足りない補足を書く
- 使用上の注意点や、関連する型の説明など

```cpp
/// @brief ユーザーリポジトリ。永続化層へのアクセスを抽象化する。
///
/// @details このクラスはスレッドセーフではない。マルチスレッドで利用する場合は呼び出し側でロックを取ること。
class UserRepository { };
```

### @tparam（型パラメータ）

- テンプレートの型パラメータを説明する

```cpp
/// @brief 指定したキーで値を取得する。
///
/// @tparam TKey キーの型。
/// @tparam TValue 値の型。
/// @param key 検索するキー。
/// @return 見つかった値。存在しない場合は default。
template <typename TKey, typename TValue>
TValue get_or_default(const std::map<TKey, TValue>& map, const TKey& key);
```

### @note / @warning

- 注意事項や警告を明示する

```cpp
/// @brief バッファを確保する。
///
/// @param size 確保するサイズ（バイト）。
/// @return 確保されたバッファ。呼び出し側で解放すること。
/// @warning 返されたポインタは delete[] で解放すること。
char* allocate_buffer(std::size_t size);
```

### @code / @endcode（使用例）

- 使用例を示す場合は `@code` と `@endcode` で囲む

```cpp
/// @brief パスを正規化し、存在する場合はフルパスを返す。
///
/// @param path 正規化するパス。
/// @return 正規化されたフルパス。ファイルが存在しない場合は空文字列。
///
/// @code
/// std::string full_path = resolve_path("~/config.json");
/// if (!full_path.empty()) {
///     std::cout << full_path << std::endl;
/// }
/// @endcode
std::string resolve_path(const std::string& path);
```

### @see / @sa（関連項目）

- 関連する型やメンバーを参照する

```cpp
/// @brief User を ID で取得する。
///
/// @param id ユーザー ID。0 より大きい必要がある。
/// @return 見つかったユーザー。存在しない場合は nullptr。
/// @see get_all
/// @see create
std::unique_ptr<User> get_by_id(int id);
```

### インラインコメント（`///<`）

- メンバ変数など、1 行で済む場合は行末に `///<` で記載する

```cpp
class UserService {
public:
    std::unique_ptr<User> get_by_id(int id);

private:
    std::string user_name_;  ///< ユーザー名。
    int count_;              ///< アイテム数。
};
```

### 1 行コメント

- 1 行で説明できる場合は `@brief` のみで簡潔に書く

```cpp
/// @brief アイテムの合計金額を計算する。
int calculate_total(const std::vector<Item>& items);
```

### オーバーライド

- 基底クラスのメソッドをオーバーライドし、挙動が変わらない場合は基底の説明を参照する旨を書く
- 挙動が変わる場合は、変更点を `@brief` に書く

```cpp
/// @brief 文字列表現を返す。基底の形式に ID を付加する。
std::string to_string() const override;
```

---

## 言語機能の利用

C++ の古い書き方はメモリリーク、ダングリングポインタ、未定義動作など安全性を損ないます。C++17 以上を前提とし、以下のモダンな書き方を採用します。

### nullptr

| NG（避ける） | OK（推奨） |
| ------------- | ---------- |
| `NULL`、`0` による null 表現 | `nullptr` を使用する |
| `if (ptr == NULL)` | `if (ptr == nullptr)` |
| `int* p = 0;` | `int* p = nullptr;` |

**理由**: `NULL` は `0` や `(void*)0` にマクロ展開されることがあり、整数オーバーロードと曖昧になる場合がある。`nullptr` は型安全な null ポインタ定数。

### スマートポインタ

| NG（避ける） | OK（推奨） |
| ------------- | ---------- |
| 生ポインタで所有権を管理 | `std::unique_ptr` または `std::shared_ptr` |
| `new` / `delete` を直接呼ぶ | `std::make_unique` / `std::make_shared` |
| `User* get_user();`（所有権が不明） | `std::unique_ptr<User> get_user();` |
| `delete ptr;` を手動で呼ぶ | スマートポインタに任せて RAII を活用 |

```cpp
// NG: メモリリークや二重解放の危険
User* create_user() {
    return new User();  // 呼び出し側が delete を忘れるとリーク
}

// OK: 所有権が明確で自動解放
std::unique_ptr<User> create_user() {
    return std::make_unique<User>();
}
```

**所有権の使い分け**: 単一所有者は `std::unique_ptr`、共有所有者は `std::shared_ptr`。参照のみ渡す場合は生ポインタや参照でよい。

### RAII とリソース管理

| NG（避ける） | OK（推奨） |
| ------------- | ---------- |
| 手動の `new` / `delete` | RAII（コンストラクタで取得、デストラクタで解放） |
| `malloc` / `free` | `new` / `delete` または標準ライブラリ |
| 生のファイルハンドル | `std::fstream` や `std::ifstream` |
| 手動ロック・アンロック | `std::lock_guard`、`std::scoped_lock` |

```cpp
// NG: 例外でアンロックされない
mutex.lock();
do_something();  // ここで例外が出ると mutex が解放されない
mutex.unlock();

// OK: RAII で確実に解放
{
    std::lock_guard<std::mutex> lock(mutex);
    do_something();
}
```

### 型キャスト

| NG（避ける） | OK（推奨） |
| ------------- | ---------- |
| C スタイルキャスト `(T)x` | `static_cast<T>(x)`、`dynamic_cast<T>(x)` などを明示的に使う |
| `reinterpret_cast` の安易な使用 | 必要最小限に。代替手段がないか検討する |

```cpp
// NG: 意図が不明で危険
double d = 3.14;
int i = (int)d;           // どのキャストか不明
void* p = (void*)&obj;    // 非常に危険

// OK: 意図が明確
int i = static_cast<int>(d);
void* p = static_cast<void*>(&obj);  // 必要に応じて
```

### 列挙型

| NG（避ける） | OK（推奨） |
| ------------- | ---------- |
| `enum`（スコープなし、整数への暗黙変換） | `enum class`（スコープ付き、型安全） |
| `enum Status { A, B };` | `enum class Status { A, B };` |

```cpp
// NG: 整数と混同しやすい
enum Status { Pending, Done };
int x = Pending;  // 暗黙変換で意図しない使い方ができる

// OK: 型安全
enum class Status { Pending, Done };
Status s = Status::Pending;
// int x = s;  // エラー。明示的に static_cast が必要
```

### コンテナと文字列

| NG（避ける） | OK（推奨） |
| ------------- | ---------- |
| C スタイル配列 `int a[10]` | `std::array<int, 10>` または `std::vector<int>` |
| 可変長配列の `new[]` / `delete[]` | `std::vector` |
| `char*`、`char[]` で文字列管理 | `std::string` |
| `std::vector` の `push_back` で大量追加 | 可能なら `reserve` で事前確保 |

```cpp
// NG: 境界チェックなし、サイズ管理が手動
int arr[10];
char* str = new char[100];
// ...
delete[] str;

// OK: 境界チェック、自動メモリ管理
std::array<int, 10> arr;
std::vector<int> vec;
vec.reserve(100);
std::string str;
```

### ループ

| NG（避ける） | OK（推奨） |
| ------------- | ---------- |
| インデックスによる手動ループ（不要な場合） | 範囲 for 文 `for (const auto& x : range)` |
| `for (int i = 0; i < v.size(); ++i)` で要素のみ参照 | `for (const auto& item : v)` |

```cpp
// NG: インデックスミス、型の冗長
for (std::size_t i = 0; i < users.size(); ++i) {
    process(users[i]);
}

// OK: 簡潔で安全
for (const auto& user : users) {
    process(user);
}
```

### override と final

| NG（避ける） | OK（推奨） |
| ------------- | ---------- |
| オーバーライドで `override` を付けない | 仮想関数のオーバーライドには必ず `override` を付ける |
| 継承を禁止したいクラスで `final` を付けない | 継承禁止ならクラスに `final` を付ける |

```cpp
// NG: 基底のシグネチャ変更でオーバーライドが外れることに気づかない
class Derived : public Base {
    void foo();  // 基底の foo と違うとオーバーライドにならない
};

// OK: コンパイラが検証する
class Derived : public Base {
    void foo() override;  // 基底と一致しないとコンパイルエラー
};
```

### const の積極的な利用

| NG（避ける） | OK（推奨） |
| ------------- | ---------- |
| 変更しない引数を非 const で渡す | `const T&` で参照渡し、変更しないことを明示 |
| メンバを変更しないメソッドに `const` を付けない | `void get_name() const;` |
| 変更しないローカル変数を非 const で宣言 | `const auto x = ...` |
| ポインタの指す先を変更しないのに非 const ポインタ | `const T*` または `const T* const` |

```cpp
// NG: 呼び出し側が変更されないと判断できない
void process(std::vector<int>& items);
std::string get_name();

// OK: 変更しないことが明示される
void process(const std::vector<int>& items);
std::string get_name() const;
```

### 型エイリアス

| NG（避ける） | OK（推奨） |
| ------------- | ---------- |
| `typedef`（テンプレートで冗長になりがち） | `using` による型エイリアス |
| `typedef std::map<K, V> Map;` | `using Map = std::map<K, V>;` |

```cpp
// NG: テンプレートで typedef は複雑
typedef void (*Func)(int);

// OK: 読みやすい
using Func = void (*)(int);
template <typename T>
using Ptr = std::unique_ptr<T>;
```

### std::span（C++20）

連続したメモリ領域を「所有せずに参照する」場合は `std::span` を使う。ポインタとサイズのペアより安全で、境界チェックやサイズ不一致のバグを防ぐ。

| NG（避ける） | OK（推奨） |
| ------------- | ---------- |
| `void process(int* data, size_t size)` | `void process(std::span<int> data)` |
| `void process(const int* data, size_t size)` | `void process(std::span<const int> data)` |
| ポインタとサイズを別々に渡す | `std::span` でペアとして渡す |

```cpp
// NG: ポインタとサイズの対応が壊れやすい、境界違反の危険
void process(int* data, size_t size);
void process(std::vector<int>& v) {
    process(v.data(), v.size());  // 別々に渡すとミスが起きる
}

// OK: 1 つのオブジェクトで管理、境界情報を常に保持
void process(std::span<int> data);
void process(std::vector<int>& v) {
    process(v);  // vector は span に暗黙変換可能
}
```

**注意**: `std::span` は所有権を持たないビュー。参照先の寿命より長く保持するとダングリング参照になる。C++20 未満の場合は `gsl::span`（Guidelines Support Library）の利用を検討する。

### std::string_view（C++17）

文字列を「読み取り専用で参照する」場合は `std::string_view` を使う。コピー不要で、`std::string`、`const char*`、文字列リテラルなどから受け取れる。

| NG（避ける） | OK（推奨） |
| ------------- | ---------- |
| `const std::string&` で文字列リテラルを受け取る | `std::string_view` を使う（不要なアロケーション回避） |
| `const char*` と `size_t` のペアで渡す | `std::string_view` で渡す |
| 部分文字列のコピーを渡す | `std::string_view` で範囲を渡す |

```cpp
// NG: 文字列リテラル渡しで毎回 std::string が構築される
void process(const std::string& s);
process("hello");  // 一時オブジェクトが生成される

// OK: コピーなしで参照
void process(std::string_view s);
process("hello");
process(std::string("hello"));
```

**注意**: `std::string_view` は所有権を持たない。参照先の寿命より長く保持しないこと。

### std::optional（C++17）

「値があるかもしれない」を型で表現する。ヌルポインタや特殊値（-1 など）の代わりに使う。

| NG（避ける） | OK（推奨） |
| ------------- | ---------- |
| ポインタで「無い」を表現（`nullptr`） | `std::optional<T>` |
| `-1` や `SIZE_MAX` で「無効」を表現 | `std::optional` |
| `bool` と `T` のペアで返す | `std::optional<T>` |

```cpp
// NG: ポインタで「無い」を表現、所有権が曖昧
User* find_user(int id);  // nullptr で「見つからない」？

// OK: 意図が明確
std::optional<User> find_user(int id);
auto user = find_user(123);
if (user) {
    process(*user);
}
```

### std::variant（C++17）

型安全な共用体。「いくつかの型のいずれか」を表現する。

| NG（避ける） | OK（推奨） |
| ------------- | ---------- |
| `union`（型安全でない） | `std::variant` |
| `void*` で複数型を扱う | `std::variant` |
| 継承で「いずれか」を表現（過剰な場合） | `std::variant` |

```cpp
// NG: union は型安全でない
union Value { int i; double d; };
Value v; v.i = 42;
double x = v.d;  // 未定義動作

// OK: 型安全
std::variant<int, double> v = 42;
std::visit([](auto&& val) { /* ... */ }, v);
```

### 構造化束縛（C++17）

ペアやタプル、構造体の要素を直接分解して受け取る。

| NG（避ける） | OK（推奨） |
| ------------- | ---------- |
| `std::pair` の `first` / `second` を個別に参照 | 構造化束縛で分解 |
| イテレータをデリファレンスして要素を取り出す冗長な書き方 | 構造化束縛で簡潔に |

```cpp
// NG: first/second でアクセス
for (const auto& p : map) {
    const auto& key = p.first;
    const auto& value = p.second;
}

// OK: 構造化束縛
for (const auto& [key, value] : map) {
    process(key, value);
}
```

### ムーブセマンティクスと右辺値参照

コピーが重いオブジェクトはムーブを積極的に使う。ムーブコンストラクタ・ムーブ代入演算子には `noexcept` を付ける。

| NG（避ける） | OK（推奨） |
| ------------- | ---------- |
| 戻り値で大きなオブジェクトをコピー | ムーブまたは RVO で返す |
| ムーブ可能な引数を const 参照で受け取る | `T&&` で受け取り `std::move` でムーブ |
| ムーブコンストラクタで `noexcept` を付けない | `noexcept` を付ける（コンテナの再配置でムーブが使われる） |

```cpp
// NG: 不要なコピー
std::vector<int> get_data() {
    std::vector<int> v = /* ... */;
    return v;  // C++17 では RVO でコピー省略されるが、明示的にムーブも可
}

// OK: ムーブまたは RVO
std::vector<int> get_data() {
    std::vector<int> v = /* ... */;
    return v;  // RVO またはムーブ
}

// 引数でムーブを受け取る場合
void take_ownership(std::unique_ptr<User> user);  // 値で受け取る
```

### explicit コンストラクタ

1 引数コンストラクタには `explicit` を付けて、意図しない暗黙変換を防ぐ。

| NG（避ける） | OK（推奨） |
| ------------- | ---------- |
| 1 引数コンストラクタを `explicit` なしで定義 | `explicit` を付ける |

```cpp
// NG: 意図しない変換が起こる
class String {
public:
    String(int size);  // String s = 10; が通ってしまう
};

// OK
class String {
public:
    explicit String(int size);
};
```

### [[nodiscard]]（C++17）

戻り値を無視するとバグになる関数には `[[nodiscard]]` を付ける。

| NG（避ける） | OK（推奨） |
| ------------- | ---------- |
| 戻り値を無視すると問題になる関数に何も付けない | `[[nodiscard]]` を付ける |

```cpp
// NG: 戻り値の無視でバグになりやすい
bool try_parse(const std::string& s, int& out);

// OK: 無視するとコンパイラが警告
[[nodiscard]] bool try_parse(const std::string& s, int& out);
```

`std::unique_ptr::get()`、`std::optional::value()` など標準ライブラリでも広く使われている。

### noexcept

例外を投げない関数には `noexcept` を付ける。特にムーブコンストラクタ・ムーブ代入演算子は、コンテナの再配置で使われるため `noexcept` を付けるとパフォーマンスと例外安全性の両面で有利。

| NG（避ける） | OK（推奨） |
| ------------- | ---------- |
| 例外を投げないのに `noexcept` を付けない | `noexcept` を付ける |
| ムーブコンストラクタで `noexcept` を付けない | `noexcept` を付ける |

### if constexpr（C++17）

コンパイル時に分岐する場合は `if constexpr` を使う。テンプレート内で型に応じた処理を分けられる。

| NG（避ける） | OK（推奨） |
| ------------- | ---------- |
| SFINAE やタグディスパッチで複雑に分岐 | `if constexpr` で簡潔に |
| 実行時 `if` でコンパイル時分岐を実現しようとする | `if constexpr` を使う |

```cpp
template <typename T>
void process(T&& value) {
    if constexpr (std::is_integral_v<std::decay_t<T>>) {
        // 整数型の処理
    } else if constexpr (std::is_floating_point_v<std::decay_t<T>>) {
        // 浮動小数点の処理
    } else {
        // その他
    }
}
```

### 初期化子付き if / switch（C++17）

条件式の前に変数宣言を置ける。

| NG（避ける） | OK（推奨） |
| ------------- | ---------- |
| スコープを広げて変数を宣言 | 初期化子付き if でスコープを限定 |

```cpp
// NG: it のスコープが広い
auto it = map.find(key);
if (it != map.end()) {
    process(it->second);
}

// OK: it のスコープが if 内に限定
if (auto it = map.find(key); it != map.end()) {
    process(it->second);
}
```

### constexpr

コンパイル時に計算できる値や関数には `constexpr` を付ける。

| NG（避ける） | OK（推奨） |
| ------------- | ---------- |
| コンパイル時定数を実行時に計算 | `constexpr` でコンパイル時に計算 |
| 定数表を実行時初期化 | `constexpr` でコンパイル時構築 |

### 三原則・五原則

RAII を正しく実装するため、コピーコンストラクタ・コピー代入・デストラクタを定義する場合は「三原則」を満たす。C++11 以降はムーブを加えた「五原則」を意識する。`= default` や `= delete` を積極的に使う。

```cpp
class Resource {
public:
    Resource() = default;
    ~Resource() = default;
    Resource(const Resource&) = delete;             // コピー禁止
    Resource& operator=(const Resource&) = delete;
    Resource(Resource&&) noexcept = default;        // ムーブは許可
    Resource& operator=(Resource&&) noexcept = default;
};
```

### その他の推奨

- **auto**: 型が明らかな場合（イテレータ、ラムダなど）は `auto` で簡潔に書く。可読性を損なう場合は型を明示する。
- **範囲 for**: 要素の走査には範囲 for 文を優先する。
- **C++ バージョン**: C++17 を最低ラインとし、C++20 が使える環境では `std::span` などを積極的に利用する。
- **生ポインタ**: 所有権を持たない参照として使う場合は可。所有権を持つ場合は必ずスマートポインタを使う。

---

## その他の推奨事項

### ファイルの構成

- 1 ヘッダに 1 クラス（1 つの主要な型）を配置する
- ヘッダファイル名は snake_case で、対応するクラスを表す名前にする: `user_service.hpp`（クラス `UserService` を定義する場合）

### ビルド環境

- CMake を用いてビルドを管理する
- [CMake のインストール](../setup-environment/setup-cmake) を参照

### clang-format による規約の自動適用

コーディング規約をエディタ・CI で自動適用するために、**clang-format** を利用します。

### 推奨設定例（.clang-format）

リポジトリのルートに `.clang-format` を置くと、その配下の C/C++ ファイルに適用されます。

```yaml
BasedOnStyle: Google
Language: Cpp
IndentWidth: 4
ColumnLimit: 100
SortIncludes: true
```

### 拡張機能のインストール

VSCode で C++ 開発を行う場合は、以下の拡張機能をインストールしてください。

- **C/C++**（`ms-vscode.cpptools`）
- **clangd**（`llvm-vs-code-extensions.vscode-clangd`）または **C/C++** 拡張

インストール手順は [エディタ/IDE のインストール](../setup-environment/setup-editor) を参照してください。

---

## 参考リンク

- [Google C++ Style Guide](https://google.github.io/styleguide/cppguide.html)
- [C++ Core Guidelines](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)
- [Doxygen マニュアル](https://www.doxygen.nl/manual/)
- [clang-format](https://clang.llvm.org/docs/ClangFormat.html)
