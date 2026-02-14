---
sidebar_position: 1
sidebar_label: C#
---

# C# コーディング規約

本プロジェクトの C# コードは、[Microsoft の公式コーディング規約](https://learn.microsoft.com/ja-jp/dotnet/csharp/fundamentals/coding-style/coding-conventions)をベースにし、チーム内で一貫したスタイルを保つために以下のルールに従います。

---

## 基本方針

次の 4 つの目標を重視します。

| 方針       | 説明                                                      |
| ---------- | --------------------------------------------------------- |
| **正確性** | 複数回の編集後も、コードが堅牢で正しく動作すること        |
| **学習**   | .NET および C# の機能を習得しやすいガイドラインであること |
| **一貫性** | プロジェクト全体で同じスタイルに揃えること                |
| **採用**   | 新しい言語機能の利用を推奨すること                        |

---

## 名前付け規則

### 命名規約一覧

| 要素               | 規則                            | 例                          |
| ------------------ | ------------------------------- | --------------------------- |
| クラス             | PascalCase                      | `UserService`               |
| インターフェース   | PascalCase（`I` プレフィックス推奨） | `IRepository`               |
| 構造体             | PascalCase                      | `Point`                     |
| 列挙型             | PascalCase                      | `OrderStatus`               |
| 列挙型のメンバ     | PascalCase                      | `Pending`、`Processing`     |
| レコード           | PascalCase                      | `OrderDto`                  |
| デリゲート         | PascalCase                      | `EventHandler`              |
| 名前空間           | PascalCase                      | `MyProject.Services`        |
| 公開メソッド       | PascalCase                      | `SaveChanges`               |
| 非公開メソッド     | PascalCase                      | `ValidateInput`             |
| 非同期メソッド     | PascalCase + `Async` サフィックス | `GetUserAsync`              |
| プロパティ         | PascalCase                      | `FirstName`                 |
| イベント           | PascalCase                      | `OnSaved`                   |
| パブリックフィールド | PascalCase（使用は非推奨）      | `MaxValue`                  |
| プライベートフィールド | `_` 付きキャメルケース           | `_connectionString`、`_logger` |
| 読み取り専用静的フィールド | PascalCase                    | `DefaultTimeout`            |
| パラメータ         | camelCase                       | `userId`、`firstName`       |
| ローカル変数       | camelCase                       | `itemCount`                 |
| 定数               | PascalCase                      | `MaxRetryCount`             |
| 型パラメータ       | PascalCase（`T` または `TKey` 等） | `T`、`TValue`               |
| ファイル名         | メインの型名に一致              | `UserService.cs`            |
| ディレクトリ名     | PascalCase                      | `Services`、`ViewModels`    |

### 各規約の詳細

以下、表の各行について説明と具体例を示します。

#### クラス

クラスは名詞または名詞句で命名し、PascalCase を使用します。役割が分かる名前を付けます。

```csharp
public class UserService { }
public class OrderProcessor { }
public class HttpClientWrapper { }
```

#### インターフェース

インターフェースは PascalCase とし、`I` プレフィックスを付けることで型の種別を明確にします。形容詞または名詞が一般的です。

```csharp
public interface IRepository { }
public interface IDisposable { }
public interface IUserValidator { }
```

#### 構造体

構造体もクラスと同様に PascalCase で、名詞で命名します。

```csharp
public struct Point { }
public struct DateRange { }
public struct Color { }
```

#### 列挙型

列挙型は PascalCase で、単数形の名詞で命名します。

```csharp
public enum OrderStatus { }
public enum LogLevel { }
public enum DayOfWeek { }
```

#### 列挙型のメンバ

列挙型のメンバも PascalCase を使用します。略語は避け、意味が分かる名前にします。

```csharp
public enum OrderStatus
{
    Pending,
    Processing,
    Shipped,
    Delivered
}
```

#### レコード

レコードはクラスと同様に PascalCase で命名します。DTO の場合は `Dto` や `Model` などのサフィックスを用いることがあります。

```csharp
public record OrderDto(int Id, string Name);
public record UserModel(string FirstName, string LastName);
```

#### デリゲート

デリゲートは PascalCase で、動作を表す名前にします。イベント用のデリゲートは `EventHandler` サフィックスが慣例です。

```csharp
public delegate void EventHandler(object? sender, EventArgs e);
public delegate bool Predicate<T>(T item);
```

#### 名前空間

名前空間は PascalCase で、組織・プロジェクト・機能などを階層で表します。アンダースコアやハイフンは使いません。

```csharp
namespace MyCompany.MyProject.Services;
namespace System.Collections.Generic;
```

#### 公開メソッド

公開メソッドは PascalCase で、動詞または動詞句で命名します。

```csharp
public void SaveChanges() { }
public User GetUserById(int id) => default;
public bool TryParse(string value, out int result) => int.TryParse(value, out result);
```

#### 非公開メソッド

非公開メソッドも PascalCase を使用します。C# では public/private にかかわらずメソッドは PascalCase が標準です。

```csharp
private void ValidateInput() { }
private int CalculateTotal() => 0;
```

#### 非同期メソッド

非同期メソッドには `Async` サフィックスを付け、呼び出し側が非同期であることを明確にします。

```csharp
public async Task<User> GetUserAsync(int id, CancellationToken ct = default) => default;
public async ValueTask<bool> TryGetAsync(string key) => false;
```

#### プロパティ

プロパティは PascalCase で、名詞または形容詞で命名します。

```csharp
public string FirstName { get; set; }
public int Count { get; }
public bool IsValid { get; }
```

#### イベント

イベントは PascalCase で、動作の過去形や `On` プレフィックスを用いることが多いです。

```csharp
public event EventHandler? Saved;
public event EventHandler<EventArgs>? OnCompleted;
```

#### パブリックフィールド

パブリックフィールドは PascalCase ですが、プロパティで代用することを推奨します。使用する場合は定数や読み取り専用に限定します。

```csharp
public const int MaxRetryCount = 3;
public static readonly TimeSpan DefaultTimeout = TimeSpan.FromSeconds(30);
```

#### プライベートフィールド

プライベートフィールドは **`_` 付きのキャメルケース**（_camelCase）で統一します。

```csharp
private int _count;
private readonly string _connectionString;
private readonly ILogger _logger;
```

#### 読み取り専用静的フィールド

読み取り専用の静的フィールドは PascalCase を使用します。

```csharp
private static readonly string DefaultName = "Unknown";
public static readonly ImmutableArray<int> EmptyIds = ImmutableArray<int>.Empty;
```

#### パラメータ

メソッドのパラメータは camelCase で、意味が分かる名前を付けます。

```csharp
public void CreateUser(string firstName, string lastName, int age) { }
public void Process(Stream inputStream, Encoding encoding) { }
```

#### ローカル変数

ローカル変数は camelCase で、スコープ内で役割が明確になるようにします。

```csharp
var itemCount = items.Count;
var userName = GetUserName();
int total = 0;
```

#### 定数

定数は PascalCase で、大文字のみのスネークケースは使いません。

```csharp
public const int MaxRetryCount = 3;
private const string DefaultFormat = "yyyy-MM-dd";
```

#### 型パラメータ

型パラメータは `T` または `T` に意味を付けた名前（`TKey`、`TValue` など）にします。

```csharp
public class Repository<T> { }
public interface IDictionary<TKey, TValue> { }
public T GetOrDefault<T>(T value) => value;
```

#### ファイル名

C# のファイル名は、そのファイルに定義するメインの型（クラス・構造体・列挙型など）の名前と一致させます。

```
UserService.cs
OrderRepository.cs
OrderStatus.cs
```

#### ディレクトリ名

ディレクトリ名は PascalCase で、名前空間の階層に対応させることが多いです。単数形にするとクラス名や名前空間名と同一になり曖昧で扱いづらくなるため、**複数形**（`Services`、`Models` など）を用いるのが一般的です。

```
Services/
ViewModels/
Models/
Data/
```

### 識別子の基本ルール

- 識別子は **大文字小文字を区別** する
- 名前は意味が分かるものにする
- 略語は避け、必要な場合は一般的な略語（`Id`、`Xml` など）に限る

---

## コードの書式

### インデント・スペース

- **インデント**: スペース 4 つ
- **1 行の長さ**: 原則 120 文字以内（可読性を優先）
- 演算子の前後にスペースを入れる: `x + y`、`a == b`

### ブレース（中括弧）

- `{` は同じ行の末尾に配置（K&R スタイル）

```csharp
if (condition)
{
    DoSomething();
}
```

- 1 行で書ける `if` でも、複数文になる場合はブレースを省略しない

```csharp
// 推奨
if (condition)
{
    DoSomething();
    DoOtherThing();
}

// 非推奨
if (condition)
    DoSomething();
    DoOtherThing();  // if に含まれない
```

### 空行

- 論理的なブロックの区切りに 1 行空ける
- メソッドの間に 1 行空ける
- 過度な空行は避ける

---

## 言語機能の利用

### var の使用

- 型が明らかな場合は `var` を使用する

```csharp
var list = new List<string>();
var result = GetUserById(1);
```

- 型が読み取り手にとって分かりにくい場合は、明示的な型を書く

```csharp
// 推奨: 型が明確
int count = GetCount();

// 避ける: 型が分かりにくい
var data = GetData();
```

### コレクション初期化子

- 可能な場合はコレクション初期化子を使う

```csharp
var list = new List<int> { 1, 2, 3 };
var dict = new Dictionary<string, int> { ["a"] = 1, ["b"] = 2 };
```

### パターンマッチング

- 適切な場面ではパターンマッチングを活用する

```csharp
if (obj is string s)
{
    Console.WriteLine(s.Length);
}

var result = value switch
{
    1 => "one",
    2 => "two",
    _ => "other"
};
```

### null チェック

- null 合体演算子 `??`、null 条件演算子 `?.` を適宜利用する
- C# 8.0 以降では Nullable Reference Types を有効にすることを推奨

```csharp
var name = user?.Name ?? "Unknown";
```

---

## その他の推奨事項

### ファイルの構成

- 1 ファイルに 1 クラス（1 つの主要な型）を配置する
- ファイル名はクラス名と一致させる: `UserService.cs`

### using ディレクティブ

- 不要な `using` は削除する
- `using` はファイル先頭でアルファベット順に並べる（または IDE の並び順に従う）
- 名前空間の宣言はファイルスコープ `namespace` を利用可能な場合は検討する

```csharp
// ファイルスコープ名前空間（C# 10+）
namespace MyProject.Services;

public class UserService { }
```

### XML ドキュメントコメント

公開 API（public クラス・メソッド・プロパティなど）には XML ドキュメントコメントを付けます。[Microsoft の推奨タグ](https://learn.microsoft.com/ja-jp/dotnet/csharp/language-reference/xmldoc/recommended-tags) に従い、以下のルールで記載します。

#### 基本ルール

| ルール           | 説明                                                                 |
| ---------------- | -------------------------------------------------------------------- |
| summary は必須   | すべての公開型・メンバーに `<summary>` を付ける                      |
| 文末の句点       | 各説明文は句点で終える                                               |
| param の一致     | `<param>` は仮引数名と一致させる（コンパイラが検証する）             |
| cref の検証      | `<see cref="..."/>` や `<exception cref="..."/>` の参照はコンパイラが検証する |

#### タグ一覧

| タグ            | 用途                                         | 記載する場面                         |
| --------------- | -------------------------------------------- | ------------------------------------ |
| summary         | 型またはメンバーの概要                       | すべての公開 API                     |
| remarks         | 補足説明（概要で足りない場合）               | 必要に応じて                         |
| param           | 仮引数の説明                                 | メソッドに仮引数がある場合           |
| returns         | 戻り値の説明                                 | 戻り値があるメソッド                 |
| value           | プロパティの値の説明                         | プロパティ                           |
| exception       | 送出する例外と発生条件                       | 例外を送出する場合                   |
| typeparam       | 型パラメータの説明                           | ジェネリックの型パラメータがある場合 |
| example         | 使用例                                       | 挙動が分かりにくい場合               |
| see             | 他メンバーへの参照                           | クロスリファレンス                   |
| seealso         | 関連項目                                     | 「関連」セクション用                 |
| paramref        | 仮引数への参照                               | 説明文中で仮引数名を参照する場合     |
| typeparamref    | 型パラメータへの参照                         | 説明文中で型パラメータを参照する場合 |
| inheritdoc      | 基底クラス・インターフェースから継承         | オーバーライドで挙動が変わらない場合 |

#### summary（概要）

- 1〜2 文で型またはメンバーの役割を説明する
- 命令形・現在形で書く（「〜します」「〜を返します」など）

```csharp
/// <summary>
/// ユーザー ID でユーザーを取得します。
/// </summary>
public User? GetById(int id) => _users.FirstOrDefault(u => u.Id == id);

/// <summary>
/// ユーザー管理サービス。CRUD 操作を提供します。
/// </summary>
public class UserService { }
```

#### param（仮引数）

- 仮引数ごとに `<param name="仮引数名">説明</param>` を記載する
- 仮引数名は実際の仮引数と一致させる必要がある

```csharp
/// <summary>
/// 指定した ID とオプションでユーザーを取得します。
/// </summary>
/// <param name="id">ユーザー ID。</param>
/// <param name="includeDeleted">true の場合、削除済みユーザーも含めて検索する。デフォルトは false。</param>
/// <returns>見つかったユーザー。存在しない場合は null。</returns>
public User? GetById(int id, bool includeDeleted = false) => /* ... */;
```

#### returns（戻り値）

- 戻り値の内容や意味を説明する
- `void` や戻り値がないメソッドでは `<returns>` は不要

```csharp
/// <summary>
/// 設定ファイルをパースして辞書で返します。
/// </summary>
/// <param name="path">設定ファイルのパス。</param>
/// <returns>パース結果の辞書。キーは設定名、値は設定値。</returns>
public IReadOnlyDictionary<string, string> ParseConfig(string path) => /* ... */;
```

#### value（プロパティ）

- プロパティの値が何を表すかを説明する
- get のみのプロパティでは `<value>` を使う。set もある場合は「取得・設定する値」のように書く

```csharp
/// <summary>
/// ユーザー名を取得または設定します。
/// </summary>
/// <value>ユーザー名。null の場合は未設定。</value>
public string? Name { get; set; }

/// <summary>
/// アイテムの数を取得します。
/// </summary>
/// <value>アイテムの数。0 以上。</value>
public int Count => _items.Count;
```

#### exception（例外）

- 送出する例外クラスと、その例外が発生する条件を書く
- API の利用者が知るべき例外のみ記載する

```csharp
/// <summary>
/// 利用可能な次のポートに接続します。
/// </summary>
/// <param name="minimum">1024 以上のポート番号。</param>
/// <returns>割り当てられたポート番号。</returns>
/// <exception cref="ArgumentException"><paramref name="minimum"/> が 1024 未満の場合。</exception>
/// <exception cref="InvalidOperationException">利用可能なポートが見つからない場合。</exception>
public int ConnectToNextPort(int minimum)
{
    if (minimum < 1024)
        throw new ArgumentException("ポートは 1024 以上にしてください。", nameof(minimum));
    // ...
}
```

#### remarks（補足説明）

- 概要で足りない補足を書く
- 使用上の注意点や、関連する型の説明など

```csharp
/// <summary>
/// ユーザーリポジトリ。永続化層へのアクセスを抽象化します。
/// </summary>
/// <remarks>
/// このクラスはスレッドセーフではありません。マルチスレッドで利用する場合は呼び出し側でロックを取ってください。
/// </remarks>
public class UserRepository { }
```

#### typeparam（型パラメータ）

- ジェネリックの型パラメータを説明する

```csharp
/// <summary>
/// 指定したキーで値を取得します。
/// </summary>
/// <typeparam name="TKey">キーの型。</typeparam>
/// <typeparam name="TValue">値の型。</typeparam>
/// <param name="key">検索するキー。</param>
/// <returns>見つかった値。存在しない場合は default。</returns>
public TValue? GetOrDefault<TKey, TValue>(TKey key) => /* ... */;
```

#### example（使用例）

- 使用例を示す場合は `<example>` 内に `<code>` を置く

```csharp
/// <summary>
/// パスを正規化し、存在する場合はフルパスを返します。
/// </summary>
/// <param name="path">正規化するパス。</param>
/// <returns>正規化されたフルパス。ファイルが存在しない場合は null。</returns>
/// <example>
/// <code>
/// var fullPath = ResolvePath("~/config.json");
/// if (fullPath is not null)
///     Console.WriteLine(fullPath);
/// </code>
/// </example>
public string? ResolvePath(string path) => /* ... */;
```

#### クロスリファレンス（see / paramref / typeparamref）

- `<see cref="型またはメンバー"/>` で他メンバーを参照する
- `<paramref name="仮引数名"/>` で仮引数名を参照する
- `<typeparamref name="T"/>` で型パラメータを参照する

```csharp
/// <summary>
/// <see cref="User"/> を ID で取得します。
/// </summary>
/// <param name="id">ユーザー ID。<paramref name="id"/> は 0 より大きい必要があります。</param>
/// <seealso cref="GetAll"/>
/// <seealso cref="Create"/>
public User? GetById(int id) => /* ... */;
```

#### オーバーライドと inheritdoc

- 基底クラスやインターフェースのメソッドをオーバーライドし、挙動が変わらない場合は `<inheritdoc/>` で継承する
- 挙動が変わる場合は、変更点を summary に書く

```csharp
/// <inheritdoc/>
public override string ToString() => $"{Name} ({Id})";

/// <summary>
/// 基底の処理に加え、ログ出力を行います。
/// </summary>
/// <inheritdoc/>
public override void Save() => /* ... */;
```

#### 名前空間・アセンブリのドキュメント

- 名前空間やアセンブリの説明は、`NamespaceDoc` や `AssemblyInfo` など専用の空クラスに付ける方法がある
- プロジェクトのニーズに応じて検討する

---

## .editorconfig による規約の自動適用

コーディング規約をエディタ・IDE で自動適用するために、**EditorConfig**（`.editorconfig`）を利用します。VSCode では **EditorConfig for VS Code** 拡張機能、Visual Studio では標準でサポートされています。

### プロジェクトへの .editorconfig の追加

リポジトリのルートに `.editorconfig` を置くと、その配下の C# ファイルに適用されます。

```ini
# ルートの EditorConfig（全言語共通）
root = true

[*]
indent_style = space
indent_size = 4
end_of_line = lf
charset = utf-8
trim_trailing_whitespace = true
insert_final_newline = true

# C# 専用の設定
[*.cs]
indent_size = 4
```

### C# 用の推奨 .editorconfig 例

Microsoft が提供する [.editorconfig テンプレート](https://learn.microsoft.com/ja-jp/dotnet/fundamentals/code-analysis/configuration-files#option-1-add-an-editorconfig-file-to-your-project) をベースに、プロジェクトのニーズに合わせてカスタマイズしてください。

```ini
# C# のコーディング規約
[*.cs]

# this. と Me. の使用
dotnet_style_qualification_for_field = false:silent
dotnet_style_qualification_for_property = false:silent
dotnet_style_qualification_for_method = false:silent
dotnet_style_qualification_for_event = false:silent

# 言語のキーワードと型の表記の優先
dotnet_style_predefined_type_for_locals_parameters_members = true:suggestion
dotnet_style_predefined_type_for_member_access = true:suggestion

# 修飾子の並び順
dotnet_sort_system_directives_first = true
dotnet_separate_import_directive_groups = false

# 式レベルの設定
dotnet_style_parentheses_in_arithmetic_binary_operators = always_for_clarity:silent
dotnet_style_parentheses_in_relational_binary_operators = always_for_clarity:silent
dotnet_style_parentheses_in_other_binary_operators = always_for_clarity:silent
dotnet_style_parentheses_in_other_operators = never_if_unnecessary:silent

# var の使用
csharp_style_var_for_built_in_types = true:suggestion
csharp_style_var_when_type_is_apparent = true:suggestion
csharp_style_var_elsewhere = true:suggestion

# 式形式のメンバー
csharp_style_expression_bodied_methods = when_on_single_line:suggestion
csharp_style_expression_bodied_constructors = false:suggestion
csharp_style_expression_bodied_operators = when_on_single_line:suggestion
csharp_style_expression_bodied_properties = true:suggestion
csharp_style_expression_bodied_indexers = true:suggestion
csharp_style_expression_bodied_accessors = true:suggestion
csharp_style_expression_bodied_lambdas = true:suggestion
csharp_style_expression_bodied_local_functions = false:suggestion

# パターンマッチング
csharp_style_pattern_matching_over_is_with_cast_check = true:suggestion
csharp_style_pattern_matching_over_as_with_null_check = true:suggestion
csharp_style_prefer_switch_expression = true:suggestion
csharp_style_prefer_pattern_matching = true:suggestion
csharp_style_prefer_not_pattern = true:suggestion

# Null チェック
csharp_style_conditional_delegate_call = true:suggestion

# 修飾子の優先
csharp_prefer_static_local_function = true:suggestion
csharp_prefer_simple_using_statement = true:suggestion

# コードブロックの設定
csharp_prefer_braces = true:suggestion
csharp_prefer_simple_default_expression = true:suggestion
```

### 拡張機能のインストール

VSCode で EditorConfig を利用する場合は、以下の拡張機能をインストールしてください。

- **EditorConfig for VS Code**（`editorconfig.editorconfig`）

インストール手順は [エディタ/IDEのインストール](../setup-environment/setup-editor) を参照してください。

---

## 参考リンク

- [C# のコーディング規約 - Microsoft Learn](https://learn.microsoft.com/ja-jp/dotnet/csharp/fundamentals/coding-style/coding-conventions)
- [識別子の名前の規則と規約 - Microsoft Learn](https://learn.microsoft.com/ja-jp/dotnet/csharp/fundamentals/coding-style/identifier-names)
- [コードスタイルの規則 - Microsoft Learn](https://learn.microsoft.com/ja-jp/dotnet/fundamentals/code-analysis/style-rules/)
- [EditorConfig の .NET 用の規則 - Microsoft Learn](https://learn.microsoft.com/ja-jp/dotnet/fundamentals/code-analysis/configuration-files)
