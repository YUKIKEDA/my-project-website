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

- 公開 API（public クラス・メソッド・プロパティなど）には XML ドキュメントコメントを付ける
- `<summary>` は必須、パラメータや戻り値は必要に応じて記載する

```csharp
/// <summary>
/// ユーザー ID でユーザーを取得します。
/// </summary>
/// <param name="id">ユーザー ID</param>
/// <returns>見つかったユーザー、存在しない場合は null</returns>
public User? GetById(int id) => _users.FirstOrDefault(u => u.Id == id);
```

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
