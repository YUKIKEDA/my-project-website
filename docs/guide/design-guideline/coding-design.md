---
sidebar_position: 1
sidebar_label: コーディング設計ガイドライン
---

# コーディング設計ガイドライン

本ドキュメントは、プロジェクトでコードを設計する際に適用する原則とパターンをまとめたものです。
まず**モジュール設計**と**コンポーネント設計**の基礎を述べ、そのうえで SOLID、GoF デザインパターン、YAGNI、DRY を具体例とともに説明します。

---

## モジュール設計とコンポーネント設計

設計の原則（SOLID や GoF）を学ぶ前に、コードをどのような単位で分割し、どう組み立てるかを決める**モジュール設計**と**コンポーネント設計**を理解しておくことが重要です。ここでは、テスト可能・保守性・拡張性を踏まえた設計の考え方を示します。

### モジュール設計

**モジュール**とは、機能の単位としてまとめられたコードの塊です。言語によってはパッケージ、ファイル、名前空間などに相当します。モジュール設計では、責務の境界を決め、依存関係を整理します。

#### 設計の目標

| 目標                       | 説明                                                       |
| -------------------------- | ---------------------------------------------------------- |
| **高凝集**                 | 関連する機能を同じモジュールにまとめ、無関係なものを分ける |
| **低結合**                 | モジュール間の依存を最小限にし、変更の波及を抑える         |
| **明確なインターフェース** | 外部に公開する API を絞り、内部の実装を隠蔽する            |

#### 悪い例：責務が混在したモジュール

```
Services/
  UserService.cs    // ユーザー取得・保存・メール送信・ログ出力・CSV エクスポートが混在
```

1 つのモジュールに複数の責務が入ると、変更理由が増え、テストも難しくなります。

#### 良い例：責務ごとに分けたモジュール

```
Domain/
  User.cs            // ユーザーエンティティ
Services/
  UserService.cs     // ユーザーに関するビジネスロジック
Repositories/
  UserRepository.cs  // 永続化
Notifications/
  EmailSender.cs     // メール送信
Utils/
  CsvExporter.cs     // CSV エクスポート
```

ドメイン、サービス、永続化、通知など、責務ごとにモジュールを分けています。

### コンポーネント設計

**コンポーネント**とは、複数のモジュールやクラスを組み合わせた、独立して配置・置換できる単位です。API サーバー、決済モジュール、レポート機能などがコンポーネントの例です。コンポーネント設計では、境界と依存の向きを明確にします。

#### 設計のポイント

| ポイント         | 説明                                                                 |
| ---------------- | -------------------------------------------------------------------- |
| **境界の明確化** | コンポーネントの責務と、外部に提供する機能を定義する                 |
| **疎結合**       | 他のコンポーネントへの直接参照を避け、インターフェース経由で通信する |
| **置換可能性**   | 同じインターフェースを満たす別実装に差し替えられるようにする         |

#### 依存の向き

```mermaid
flowchart TB
    A[上位レイヤー（アプリケーション）]
    B[ユースケース / ドメインサービス]
    C[インフラストラクチャ（DB・メール等）]
    A -->|依存| B
    B -->|依存| C
```

上位レイヤーが下位に依存し、下位が上位を知らないようにします。インフラは抽象（インターフェース）を実装し、上位はその抽象に依存するようにします。

---

### テスト可能な設計

テスト可能な設計とは、テストから振る舞いを検証しやすくする設計のことです。テストダブル（モック・スタブ）で依存を差し替えられ、外部リソースに頼らずにテストできることが重要です。

#### 前提条件

| 条件                         | 内容                                                                            |
| ---------------------------- | ------------------------------------------------------------------------------- |
| **依存の注入**               | 外部依存（DB・API・時刻など）をコンストラクタや引数で渡し、内部で直接生成しない |
| **インターフェースの明確化** | 依存先を抽象にし、テスト用の偽物を差し込めるようにする                          |
| **決定論的な振る舞い**       | 乱数・時刻・外部 I/O を制御可能にするか、差し替え可能にする                     |

#### 悪い例：インフラ境界が分離されていない

```csharp
public class OrderService
{
    // ビジネスロジックとインフラが一体化しており、境界が分離されていない
    public Order CreateOrder(int customerId, IEnumerable<OrderItem> items)
    {
        var total = items.Sum(i => i.Price * i.Quantity);

        // 直接 DB に接続・書き込み。テスト時は実 DB が必須で、単体テスト（テストサイズ小）が不可能
        using var conn = new SqlConnection(ConfigurationManager.ConnectionStrings["Main"].ConnectionString);
        conn.Open();
        using var cmd = conn.CreateCommand();
        cmd.CommandText = "INSERT INTO orders (customer_id, total) VALUES (@cid, @total)";
        cmd.Parameters.AddWithValue("@cid", customerId);
        cmd.Parameters.AddWithValue("@total", total);
        cmd.ExecuteNonQuery();

        // 直接 SMTP でメール送信。テスト時に外部送信を避けられない
        using var smtp = new SmtpClient("smtp.example.com");
        smtp.Send("noreply@example.com", GetCustomerEmail(customerId), "注文完了", $"合計: {total}円");

        return new Order(items);
    }

    private string GetCustomerEmail(int customerId)
    {
        using var conn = new SqlConnection(/* ... */);
        // また DB アクセス...
    }
}
```

ドメインロジック（合計計算・注文生成）とインフラ（DB・メール）が同じクラス内に混在しています。単体テスト（テストサイズ小）を実行するには実 DB と SMTP が必要になり、スモールサイズテストで検証できません。インフラを抽象化していないため、テストダブルで置き換えられません。

#### 良い例：依存を注入

```csharp
public class OrderService
{
    private readonly IOrderRepository _repository;  // 抽象に依存

    public OrderService(IOrderRepository repository)
    {
        _repository = repository;
    }

    public Order CreateOrder(IEnumerable<OrderItem> items)
    {
        var order = new Order(items);
        _repository.Save(order);
        return order;
    }
}

// テスト時
public class InMemoryOrderRepository : IOrderRepository
{
    public List<Order> Orders { get; } = new();

    public void Save(Order order) => Orders.Add(order);
}

[Fact]
public void CreateOrder_ShouldAddToRepository()
{
    var repo = new InMemoryOrderRepository();
    var service = new OrderService(repo);
    var order = service.CreateOrder(new[] { new OrderItem(100, 2) });
    Assert.Single(repo.Orders);
}
```

リポジトリを注入しているため、テストでは `InMemoryOrderRepository` を使い、DB なしで検証できます。

---

### 保守性の高い設計

保守性とは、バグ修正や仕様変更を、影響範囲を把握しながら安全に行いやすい性質です。保守性を高めるには、責務の分離、名前の明確さ、ドキュメントの充実が重要です。

#### 設計のポイント

| ポイント         | 説明                                                          |
| ---------------- | ------------------------------------------------------------- |
| **責務の分離**   | 1 モジュール・1 クラスに 1 つの責務を持たせ、変更理由を減らす |
| **可読性**       | 名前・構造・コメントで意図が伝わるようにする                  |
| **変更の局所化** | 1 つの変更が 1 箇所に収まり、波及を抑える                     |
| **ドキュメント** | 責務・使い方・前提条件をコードと README で残す                |

#### 悪い例：責務が混在

```csharp
public void ProcessOrder(int orderId)
{
    var order = _db.Query("SELECT * FROM orders WHERE id = @id", orderId);
    var total = order.Items.Sum(i => i.Price * i.Quantity);
    if (total > 10000) total *= 0.9m;
    _db.Execute("UPDATE orders SET total = @total WHERE id = @id", total, orderId);
    SendEmail(order.Email, $"注文完了。合計: {total}円");
    LogToFile("order_processed.log", $"Order {orderId} processed");
}
```

取得・計算・更新・メール・ログが 1 関数に集約されており、変更やテストがしづらい構造です。

#### 良い例：責務を分離

```csharp
Order GetOrder(int orderId) { /* ... */ }
decimal CalculateTotal(Order order) { /* ... */ }
decimal ApplyDiscount(decimal total) { /* ... */ }
void SaveOrderTotal(int orderId, decimal total) { /* ... */ }

public void ProcessOrder(int orderId, IOrderRepository repo, IOrderNotifier notifier)
{
    var order = repo.Get(orderId);
    var total = CalculateTotal(order);
    total = ApplyDiscount(total);
    repo.UpdateTotal(orderId, total);
    notifier.SendConfirmation(order, total);
}
```

取得・計算・永続化・通知を関数・クラスに分け、`process_order` はそれらを組み合わせるだけにしています。

---

### 拡張性の高い設計

拡張性とは、新機能追加や条件分岐の増加を、既存コードの大幅な修正なしに実現しやすい性質です。拡張に対して開き、修正に対して閉じる（OCP）を意識します。

#### 設計のポイント

| ポイント                   | 説明                                                       |
| -------------------------- | ---------------------------------------------------------- |
| **抽象への依存**           | 具象ではなくインターフェース・抽象クラスに依存する         |
| **プラグイン的な拡張**     | 新機能を新クラス追加で対応し、既存クラスを書き換えない     |
| **設定やデータによる分岐** | ハードコードされた if より、設定やデータで振る舞いを変える |

#### 悪い例：分岐の追加のたびに既存コードを修正

```csharp
public decimal CalculateShipping(double weight, string region)
{
    return region switch
    {
        "JP" => (decimal)(weight * 100 + 500),
        "US" => (decimal)(weight * 150 + 800),
        _ => throw new ArgumentException($"Unknown: {region}")
    };
}
```

新地域を追加するたびに `calculate_shipping` を修正する必要があります。

#### 良い例：新実装の追加で拡張

```csharp
public interface IShippingStrategy
{
    decimal Calculate(double weight);
}

public class JapanShippingStrategy : IShippingStrategy
{
    public decimal Calculate(double weight) => (decimal)(weight * 100 + 500);
}

public class USShippingStrategy : IShippingStrategy
{
    public decimal Calculate(double weight) => (decimal)(weight * 150 + 800);
}

public decimal GetShippingCost(double weight, IShippingStrategy strategy)
    => strategy.Calculate(weight);
```

新地域は `ShippingStrategy` を実装したクラスを追加するだけで対応でき、`get_shipping_cost` は変更しません。

---

### モジュール・コンポーネント設計のまとめ

| 観点           | 目指す状態                                                           |
| -------------- | -------------------------------------------------------------------- |
| **テスト可能** | 依存を注入し、テストダブルで差し替えられる。外部リソースに依存しない |
| **保守性**     | 責務が分離され、変更が局所化される。名前と構造で意図が分かる         |
| **拡張性**     | 抽象に依存し、新機能を新クラス・新モジュールの追加で対応できる       |

これらの考え方を踏まえたうえで、後述の SOLID や GoF などの原則・パターンを適用すると、一貫した設計がしやすくなります。

---

## SOLID 原則

SOLID は、オブジェクト指向設計において保守性・拡張性・テスト可能性を高めるための 5 つの原則です。

| 原則                       | 略称 | 概要                                             |
| -------------------------- | ---- | ------------------------------------------------ |
| 単一責任の原則             | SRP  | 1 つのクラスは 1 つの責務だけを持つ              |
| 開放閉鎖の原則             | OCP  | 拡張に対して開き、修正に対して閉じる             |
| リスコフの置換原則         | LSP  | 派生型は基底型と置換可能であるべき               |
| インターフェース分離の原則 | ISP  | クライアントに不要なインターフェースを強制しない |
| 依存性逆転の原則           | DIP  | 具象ではなく抽象に依存する                       |

### 単一責任の原則（SRP: Single Responsibility Principle）

**「1 つのクラスには 1 つの変更理由しか持たせない」**

クラスが複数の責務を持つと、変更の影響範囲が広がり、保守が難しくなります。責務を分離することで、変更の局所化とテストの容易さを実現します。

#### 悪い例

```csharp
// 注文クラス。注文ロジック・永続化・メール送信を一手に担当している
public class Order
{
    public string CustomerEmail { get; set; }
    public List<OrderItem> Items { get; set; }

    public decimal CalculateTotal() =>
        Items.Sum(i => i.Price * i.Quantity);

    public void SaveToDatabase(IDbConnection conn) =>
        conn.Execute("INSERT INTO orders ...", ...);

    public void SendConfirmationEmail() =>
        new SmtpClient("smtp.example.com").Send(...);
}
```

注文の計算、永続化、メール送信という 3 つの責務が 1 クラスに混在しています。税計算の変更・DB スキーマの変更・メール送信先の変更が、いずれもこのクラスの修正理由になってしまいます。

#### 良い例

```csharp
// 注文のドメインロジックのみを担当
public class Order
{
    public List<OrderItem> Items { get; }

    public Order(IEnumerable<OrderItem> items) => Items = items.ToList();

    public decimal CalculateTotal() => Items.Sum(i => i.Price * i.Quantity);
}

// 注文の永続化のみを担当
public class OrderRepository
{
    public void Save(Order order, IDbConnection conn) =>
        conn.Execute("INSERT INTO orders ...", ...);
}

// 注文通知の送信のみを担当
public class OrderNotificationService
{
    public void SendConfirmation(string email, Order order) =>
        new SmtpClient("smtp.example.com").Send(...);
}
```

責務ごとにクラスを分離し、それぞれ 1 つの変更理由だけを持たせています。

---

### 開放閉鎖の原則（OCP: Open-Closed Principle）

**「拡張に対して開き、修正に対して閉じる」**

新しい機能を追加するとき、既存のコードを変更せず、拡張（新クラス追加など）で対応できるようにします。これにより、既存コードのリグレッションリスクを減らします。

#### 悪い例

```csharp
// 地域ごとの配送料計算。新地域追加のたびにこのメソッドを修正する必要がある
public decimal CalculateShippingCost(double weight, string region)
{
    return region switch
    {
        "JP" => (decimal)(weight * 100 + 500),
        "US" => (decimal)(weight * 150 + 800),
        "EU" => (decimal)(weight * 120 + 600),
        _ => throw new ArgumentException($"Unknown region: {region}")
    };
}
```

新地域を追加するたびに `calculate_shipping_cost` の中身を変更する必要があります。

#### 良い例

```csharp
// 配送料戦略の抽象
public interface IShippingStrategy
{
    decimal Calculate(double weight);
}

public class JapanShippingStrategy : IShippingStrategy
{
    public decimal Calculate(double weight) => (decimal)(weight * 100 + 500);
}

public class USShippingStrategy : IShippingStrategy
{
    public decimal Calculate(double weight) => (decimal)(weight * 150 + 800);
}

public class EUShippingStrategy : IShippingStrategy
{
    public decimal Calculate(double weight) => (decimal)(weight * 120 + 600);
}

public IShippingStrategy GetShippingStrategy(string region) => region switch
{
    "JP" => new JapanShippingStrategy(),
    "US" => new USShippingStrategy(),
    "EU" => new EUShippingStrategy(),
    _ => throw new ArgumentException($"Unknown region: {region}")
};
```

新地域を追加するときは `ShippingStrategy` を実装した新クラスを追加し、`get_shipping_strategy` に登録するだけで済みます。既存の各戦略クラスには手を入れません。

---

### リスコフの置換原則（LSP: Liskov Substitution Principle）

**「派生型は基底型と置換可能でなければならない」**

サブクラスは、スーパークラスとして使われている文脈で置き換えても、呼び出し側の期待を裏切らない振る舞いをすべきです。事前条件を強めたり、事後条件を弱めたりしないことが重要です。

#### 悪い例

```csharp
public class Rectangle
{
    protected double _width, _height;

    public virtual void SetWidth(double w) => _width = w;
    public virtual void SetHeight(double h) => _height = h;
    public double Area() => _width * _height;
}

// 正方形。Rectangle の派生型だが、置換すると期待と異なる挙動になる
public class Square : Rectangle
{
    public override void SetWidth(double w) { _width = w; _height = w; }
    public override void SetHeight(double h) { _width = h; _height = h; }
}
```

`Rectangle` を期待するコードでは「幅と高さを独立に設定できる」ことを前提にしているかもしれません。`Square` に置き換えると、`set_width` が高さも変えてしまい、呼び出し側の期待を裏切ります。これは LSP 違反です。

#### 良い例

```csharp
public interface IShape
{
    double Area();
}

public class Rectangle : IShape
{
    private readonly double _width, _height;
    public Rectangle(double width, double height) => (_width, _height) = (width, height);
    public double Area() => _width * _height;
}

public class Square : IShape
{
    private readonly double _side;
    public Square(double side) => _side = side;
    public double Area() => _side * _side;
}
```

`Shape` の契約（面積を返す）を、`Rectangle` も `Square` も同じ期待で満たしています。呼び出し側は `Shape` として扱う限り、どちらに置き換えても期待通りに動作します。

---

### インターフェース分離の原則（ISP: Interface Segregation Principle）

**「クライアントに不要なメソッドへの依存を強制しない」**

巨大なインターフェースを 1 つ作るのではなく、役割ごとに小さなインターフェースに分割し、クライアントは必要なものだけに依存するようにします。

#### 悪い例

```csharp
// 作業員のインターフェース。全ての作業員が全メソッドを実装する必要がある
public interface IWorker
{
    void Work();
    void Eat();
    void Sleep();
}

public class Robot : IWorker
{
    public void Work() => Console.WriteLine("Robot working");
    public void Eat() => throw new NotImplementedException("Robots don't eat");
    public void Sleep() => throw new NotImplementedException("Robots don't sleep");
}
```

ロボットは `eat` も `sleep` も不要なのに、`Worker` を実装するために空実装や例外を投げる必要があります。

#### 良い例

```csharp
public interface IWorkable { void Work(); }
public interface IEatable { void Eat(); }

public class Human : IWorkable, IEatable
{
    public void Work() => Console.WriteLine("Human working");
    public void Eat() => Console.WriteLine("Human eating");
}

public class Robot : IWorkable
{
    public void Work() => Console.WriteLine("Robot working");
}
```

クライアントは `work()` が必要なら `Workable` に、`eat()` が必要なら `Eatable` に依存すればよく、ロボットは `Workable` だけを実装すれば十分です。

---

### 依存性逆転の原則（DIP: Dependency Inversion Principle）

**「高レベルのモジュールは低レベルのモジュールに依存すべきでない。両者は抽象に依存すべきである」**

具象クラス（DB、ファイル、API クライアントなど）に直接依存すると、差し替えやテストが難しくなります。抽象（インターフェース・プロトコル）に依存し、具象は外部から注入するようにします。

#### 悪い例

```csharp
public class OrderService
{
    private readonly PostgreSQLOrderRepository _repository = new();  // 具象に直接依存

    public Order CreateOrder(IEnumerable<OrderItem> items)
    {
        var order = new Order(items);
        _repository.Save(order);  // PostgreSQL に固定
        return order;
    }
}
```

`PostgreSQLOrderRepository` に固定されているため、テスト用にインメモリリポジトリに差し替えたり、別 DB に切り替えたりするのが困難です。

#### 良い例

```csharp
public interface IOrderRepository
{
    void Save(Order order);
}

public class PostgreSQLOrderRepository : IOrderRepository
{
    public void Save(Order order) { /* PostgreSQL への保存処理 */ }
}

public class InMemoryOrderRepository : IOrderRepository
{
    public List<Order> Orders { get; } = new();
    public void Save(Order order) => Orders.Add(order);
}

public class OrderService
{
    private readonly IOrderRepository _repository;  // 抽象に依存

    public OrderService(IOrderRepository repository) => _repository = repository;

    public Order CreateOrder(IEnumerable<OrderItem> items)
    {
        var order = new Order(items);
        _repository.Save(order);
        return order;
    }
}
```

`OrderService` は `OrderRepository` という抽象にのみ依存しています。本番では `PostgreSQLOrderRepository` を、テストでは `InMemoryOrderRepository` を注入することで、疎結合でテストしやすい設計になります。

---

## GoF デザインパターン（Gang of Four）

GoF とは、オブジェクト指向ソフトウェア設計における 23 の古典的なデザインパターンをまとめた「オブジェクト指向における再利用のためのデザインパターン」の著者 4 人を指します。ここでは全 23 パターンをカテゴリ別に示し、各パターンの説明と具体例を載せます。

| カテゴリ             | パターン（全 23 個）                                                                                                                                                     |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **生成系**（5）      | 抽象ファクトリ、ビルダー、ファクトリメソッド、プロトタイプ、シングルトン                                                                                                 |
| **構造系**（7）      | アダプタ、ブリッジ、コンポジット、デコレータ、ファサード、フライウェイト、プロキシ                                                                                       |
| **振る舞い系**（11） | チェーン・オブ・レスポンシビリティ、コマンド、イテレータ、メディエーター、メメント、オブザーバ、ステート、ストラテジー、テンプレートメソッド、ビジター、インタープリター |

#### 生成系（5 パターン）

### ファクトリメソッド（生成系）

オブジェクトの生成をサブクラスに委譲し、クライアントは具象型に依存しないようにします。OCP に沿った拡張がしやすくなります。

```csharp
public interface ILogger
{
    void Log(string message);
}

public class FileLogger : ILogger
{
    private readonly string _filepath;
    public FileLogger(string filepath) => _filepath = filepath;
    public void Log(string message) => File.AppendAllText(_filepath, message + "\n");
}

public class ConsoleLogger : ILogger
{
    public void Log(string message) => Console.WriteLine(message);
}

public abstract class LoggerFactory
{
    public abstract ILogger CreateLogger();
}

public class FileLoggerFactory : LoggerFactory
{
    private readonly string _filepath;
    public FileLoggerFactory(string filepath) => _filepath = filepath;
    public override ILogger CreateLogger() => new FileLogger(_filepath);
}

public class ConsoleLoggerFactory : LoggerFactory
{
    public override ILogger CreateLogger() => new ConsoleLogger();
}

// 使用例：具象の Logger 型に依存せず、ファクトリから取得
void RunApplication(LoggerFactory factory)
{
    var logger = factory.CreateLogger();
    logger.Log("Application started");
}
```

### 抽象ファクトリ（生成系）

関連するオブジェクトのファミリを、具象クラスを指定せずに生成します。UI のテーマ（Windows 風 / Mac 風）や DB ファミリ（PostgreSQL / MySQL）の切り替えなどで使います。

```csharp
public interface IButton { string Render(); }
public interface ITextField { string Render(); }

public class WindowsButton : IButton { public string Render() => "[Windows Style Button]"; }
public class MacButton : IButton { public string Render() => "[Mac Style Button]"; }
public class WindowsTextField : ITextField { public string Render() => "[Windows Style TextField]"; }
public class MacTextField : ITextField { public string Render() => "[Mac Style TextField]"; }

public interface IUIFactory
{
    IButton CreateButton();
    ITextField CreateTextField();
}

public class WindowsUIFactory : IUIFactory
{
    public IButton CreateButton() => new WindowsButton();
    public ITextField CreateTextField() => new WindowsTextField();
}

public class MacUIFactory : IUIFactory
{
    public IButton CreateButton() => new MacButton();
    public ITextField CreateTextField() => new MacTextField();
}

// 使用例：プラットフォームに応じて UI ファミリを切り替え
void BuildUI(IUIFactory factory)
{
    var button = factory.CreateButton();
    var textField = factory.CreateTextField();
    Console.WriteLine($"{button.Render()} {textField.Render()}");
}
```

### ビルダー（生成系）

オブジェクトの構築過程を段階的に行い、同じ構築手順で異なる表現を生成します。多数のオプションを持つオブジェクトの生成に向きます。

```csharp
public class House
{
    public string Walls { get; set; } = "";
    public string Roof { get; set; } = "";
    public int Doors { get; set; }
    public int Windows { get; set; }
    public override string ToString() => $"House(walls={Walls}, roof={Roof}, doors={Doors}, windows={Windows})";
}

public interface IHouseBuilder
{
    void BuildWalls();
    void BuildRoof();
    void BuildDoors();
    void BuildWindows();
    House GetResult();
}

public class WoodenHouseBuilder : IHouseBuilder
{
    private readonly House _house = new();
    public void BuildWalls() => _house.Walls = "Wooden walls";
    public void BuildRoof() => _house.Roof = "Wooden roof";
    public void BuildDoors() => _house.Doors = 2;
    public void BuildWindows() => _house.Windows = 4;
    public House GetResult() => _house;
}

public class Director
{
    private readonly IHouseBuilder _builder;
    public Director(IHouseBuilder builder) => _builder = builder;

    public House Construct()
    {
        _builder.BuildWalls();
        _builder.BuildRoof();
        _builder.BuildDoors();
        _builder.BuildWindows();
        return _builder.GetResult();
    }
}

// 使用例
var builder = new WoodenHouseBuilder();
var director = new Director(builder);
var house = director.Construct();
```

### プロトタイプ（生成系）

既存のオブジェクトをコピーして新規オブジェクトを作成します。初期化コストが高いオブジェクトや、状態を複製したい場合に有効です。

```csharp
public interface IShape
{
    IShape Clone();
}

public class Circle : IShape
{
    public double Radius { get; set; }
    public int X { get; set; }
    public int Y { get; set; }
    public IShape Clone() => (IShape)MemberwiseClone();
}

public class Rectangle : IShape
{
    public double Width { get; set; }
    public double Height { get; set; }
    public IShape Clone() => (IShape)MemberwiseClone();
}

// 使用例：プロトタイプを登録し、名前でクローンを取得
public class ShapeRegistry
{
    private readonly Dictionary<string, IShape> _shapes = new();
    public void Register(string name, IShape shape) => _shapes[name] = shape;
    public IShape Create(string name) => _shapes[name].Clone();
}

var registry = new ShapeRegistry();
registry.Register("default_circle", new Circle { Radius = 10.0, X = 0, Y = 0 });
var circle2 = (Circle)registry.Create("default_circle");
```

### シングルトン（生成系）

クラスのインスタンスが 1 つだけ存在することを保証します。ログ、設定、コネクションプールなど、アプリ全体で共有すべきリソースに使います。

```csharp
public sealed class DatabaseConnection
{
    private static readonly Lazy<DatabaseConnection> _instance = new(() => new DatabaseConnection());
    public static DatabaseConnection Instance => _instance.Value;

    private DatabaseConnection()
    {
        // 接続初期化処理
    }

    public IReadOnlyList<object> Query(string sql) => Array.Empty<object>();
}

// 使用例：どこから呼んでも同じインスタンス
var conn1 = DatabaseConnection.Instance;
var conn2 = DatabaseConnection.Instance;
Debug.Assert(ReferenceEquals(conn1, conn2));
```

#### 振る舞い系（11 パターン）

### ストラテジー（振る舞い系）

アルゴリズムをインターフェースで抽象化し、実行時に差し替え可能にします。OCP と DIP を満たす典型例です。

```csharp
public interface IPaymentStrategy
{
    bool Pay(decimal amount);
}

public class CreditCardPayment : IPaymentStrategy
{
    private readonly string _cardNumber, _cvv;
    public CreditCardPayment(string cardNumber, string cvv) => (_cardNumber, _cvv) = (cardNumber, cvv);
    public bool Pay(decimal amount) { /* クレジットカード決済処理 */ return true; }
}

public class PayPalPayment : IPaymentStrategy
{
    private readonly string _email;
    public PayPalPayment(string email) => _email = email;
    public bool Pay(decimal amount) { /* PayPal 決済処理 */ return true; }
}

public class ShoppingCart
{
    private readonly IPaymentStrategy _paymentStrategy;
    private readonly List<(string Name, decimal Price)> _items = new();

    public ShoppingCart(IPaymentStrategy paymentStrategy) => _paymentStrategy = paymentStrategy;
    public void AddItem(string name, decimal price) => _items.Add((name, price));
    public bool Checkout() => _paymentStrategy.Pay(_items.Sum(i => i.Price));
}

// 使用例：決済方法を実行時に選択
var cart = new ShoppingCart(new CreditCardPayment("1234-5678", "123"));
cart.AddItem("Book", 1500);
cart.Checkout();
```

### オブザーバ（振る舞い系）

オブジェクトの状態変化を、登録された複数のオブザーバに通知します。イベント駆動や UI の更新などでよく使われます。

```csharp
public interface IObserver
{
    void Update(Subject subject);
}

public class Subject
{
    private readonly List<IObserver> _observers = new();
    private string _state = "";

    public void Attach(IObserver observer) => _observers.Add(observer);
    public void Detach(IObserver observer) => _observers.Remove(observer);
    public string GetState() => _state;

    public void SetState(string state)
    {
        _state = state;
        foreach (var o in _observers) o.Update(this);
    }
}

public class LoggingObserver : IObserver
{
    public void Update(Subject subject) => Console.WriteLine($"[Log] State changed to: {subject.GetState()}");
}

public class EmailObserver : IObserver
{
    public void Update(Subject subject) { /* メール送信処理 */ }
}

// 使用例
var subject = new Subject();
subject.Attach(new LoggingObserver());
subject.Attach(new EmailObserver());
subject.SetState("order_created");  // 両オブザーバに通知される
```

### チェーン・オブ・レスポンシビリティ（振る舞い系）

リクエストを一連のハンドラに渡し、各ハンドラが処理するか次のハンドラへ渡すかを決めます。ミドルウェアやイベント処理でよく使われます。

```csharp
public abstract class Handler
{
    protected Handler? _next;

    public Handler SetNext(Handler handler)
    {
        _next = handler;
        return handler;
    }

    public abstract string? Handle(string request);
}

public class ConcreteHandlerA : Handler
{
    public override string? Handle(string request) =>
        request == "A" ? $"HandlerA: processed {request}" : _next?.Handle(request);
}

public class ConcreteHandlerB : Handler
{
    public override string? Handle(string request) =>
        request == "B" ? $"HandlerB: processed {request}" : _next?.Handle(request);
}

// 使用例
var h1 = new ConcreteHandlerA();
var h2 = new ConcreteHandlerB();
h1.SetNext(h2);
Console.WriteLine(h1.Handle("B"));
```

### コマンド（振る舞い系）

リクエストをオブジェクトとしてカプセル化し、キューティング・元に戻す・ログなどを行いやすくします。UI の Undo/Redo や非同期ジョブに使います。

```csharp
public interface ICommand
{
    void Execute();
}

public class Light
{
    public void On() => Console.WriteLine("Light is on");
    public void Off() => Console.WriteLine("Light is off");
}

public class LightOnCommand : ICommand
{
    private readonly Light _light;
    public LightOnCommand(Light light) => _light = light;
    public void Execute() => _light.On();
}

public class LightOffCommand : ICommand
{
    private readonly Light _light;
    public LightOffCommand(Light light) => _light = light;
    public void Execute() => _light.Off();
}

public class RemoteControl
{
    private ICommand? _command;
    public void SetCommand(ICommand command) => _command = command;
    public void PressButton() => _command?.Execute();
}

// 使用例
var light = new Light();
var remote = new RemoteControl();
remote.SetCommand(new LightOnCommand(light));
remote.PressButton();
```

### イテレータ（振る舞い系）

コレクションの要素に順次アクセスするためのインターフェースを定義し、コレクションの内部構造を隠蔽します。C# では `IEnumerable<T>` と `IEnumerator<T>` で実装します。

```csharp
public class AlphabetCollection : IEnumerable<char>
{
    private readonly char[] _chars;
    public AlphabetCollection(char[] chars) => _chars = chars;

    public IEnumerator<char> GetEnumerator() => new AlphabetIterator(_chars);
    IEnumerator IEnumerable.GetEnumerator() => GetEnumerator();
}

public class AlphabetIterator : IEnumerator<char>
{
    private readonly char[] _chars;
    private int _index = -1;

    public AlphabetIterator(char[] chars) => _chars = chars;
    public char Current => _chars[_index];
    object IEnumerator.Current => Current;

    public bool MoveNext() => ++_index < _chars.Length;
    public void Reset() => _index = -1;
    public void Dispose() { }
}

// 使用例
var coll = new AlphabetCollection(new[] { 'a', 'b', 'c' });
foreach (var c in coll) Console.WriteLine(c);
```

### メディエーター（振る舞い系）

オブジェクト間の直接のやり取りをやめ、仲介者を通じて通信させます。結合を緩め、オブジェクト同士の依存を減らします。

```csharp
public interface IMediator
{
    void Notify(Colleague sender, string eventType);
}

public abstract class Colleague
{
    protected IMediator Mediator;
    protected Colleague(IMediator mediator) => Mediator = mediator;
}

public class ConcreteColleague1 : Colleague
{
    public ConcreteColleague1(IMediator m) : base(m) { }
    public void DoA() { Console.WriteLine("Colleague1 does A"); Mediator.Notify(this, "A"); }
    public void DoB() => Console.WriteLine("Colleague1 does B");
}

public class ConcreteColleague2 : Colleague
{
    public ConcreteColleague2(IMediator m) : base(m) { }
    public void DoC() { Console.WriteLine("Colleague2 does C"); Mediator.Notify(this, "C"); }
}

public class ConcreteMediator : IMediator
{
    private ConcreteColleague1 _c1 = null!;
    private ConcreteColleague2 _c2 = null!;
    public void SetColleagues(ConcreteColleague1 c1, ConcreteColleague2 c2) => (_c1, _c2) = (c1, c2);

    public void Notify(Colleague sender, string eventType)
    {
        if (eventType == "A") _c2.DoC();
        else if (eventType == "C") _c1.DoB();
    }
}

// 使用例
var mediator = new ConcreteMediator();
var c1 = new ConcreteColleague1(mediator);
var c2 = new ConcreteColleague2(mediator);
mediator.SetColleagues(c1, c2);
c1.DoA();
```

### メメント（振る舞い系）

オブジェクトの内部状態を外部に晒さずに保存・復元できるようにします。Undo やスナップショットに使います。

```csharp
public record Memento(string State);

public class Originator
{
    private string _state = "";

    public void SetState(string state) => _state = state;
    public string GetState() => _state;
    public Memento SaveToMemento() => new(_state);
    public void RestoreFromMemento(Memento memento) => _state = memento.State;
}

public class Caretaker
{
    private readonly List<Memento> _mementos = new();
    public void Add(Memento memento) => _mementos.Add(memento);
    public Memento Get(int index) => _mementos[index];
}

// 使用例
var originator = new Originator();
var caretaker = new Caretaker();
originator.SetState("State1");
caretaker.Add(originator.SaveToMemento());
originator.SetState("State2");
originator.RestoreFromMemento(caretaker.Get(0));
Console.WriteLine(originator.GetState());
```

### ステート（振る舞い系）

オブジェクトの内部状態に応じて振る舞いを変えます。状態ごとにクラスを分けることで、条件分岐を減らします。

```csharp
public interface IState
{
    void Handle(Context context);
}

public class Context
{
    private IState _state = new ConcreteStateA();
    public void SetState(IState state) => _state = state;
    public void Request() => _state.Handle(this);
}

public class ConcreteStateA : IState
{
    public void Handle(Context context)
    {
        Console.WriteLine("StateA: switching to StateB");
        context.SetState(new ConcreteStateB());
    }
}

public class ConcreteStateB : IState
{
    public void Handle(Context context)
    {
        Console.WriteLine("StateB: switching to StateA");
        context.SetState(new ConcreteStateA());
    }
}

// 使用例
var ctx = new Context();
ctx.Request();
ctx.Request();
```

### テンプレートメソッド（振る舞い系）

アルゴリズムの骨格を基底クラスで定義し、一部のステップをサブクラスで差し替えます。処理の流れは共通化しつつ、特定箇所だけオーバーライドします。

```csharp
public abstract class DataParser
{
    // テンプレートメソッド：処理の流れは固定
    public List<Dictionary<string, string>> Parse(string path)
    {
        var raw = ReadFile(path);
        var data = ParseData(raw);
        return PostProcess(data);
    }

    protected string ReadFile(string path) => File.ReadAllText(path);
    protected abstract List<Dictionary<string, string>> ParseData(string raw);

    protected virtual List<Dictionary<string, string>> PostProcess(
        List<Dictionary<string, string>> data) => data;
}

public class JSONParser : DataParser
{
    protected override List<Dictionary<string, string>> ParseData(string raw) =>
        System.Text.Json.JsonSerializer.Deserialize<List<Dictionary<string, string>>>(raw)!;
}

public class CSVParser : DataParser
{
    protected override List<Dictionary<string, string>> ParseData(string raw)
    {
        var lines = raw.TrimEnd().Split('\n');
        var headers = lines[0].Split(',');
        return lines[1..].Select(line =>
            headers.Zip(line.Split(','), (h, v) => (h, v)).ToDictionary(x => x.h, x => x.v)
        ).ToList();
    }
}
```

### ビジター（振る舞い系）

オブジェクトの構造は変えずに、新しい操作を追加します。要素のクラスに操作を追加する代わりに、ビジターが操作をまとめて持ちます。

```csharp
public interface IElement
{
    void Accept(IVisitor visitor);
}

public class ConcreteElementA : IElement
{
    public void Accept(IVisitor visitor) => visitor.VisitConcreteElementA(this);
}

public class ConcreteElementB : IElement
{
    public void Accept(IVisitor visitor) => visitor.VisitConcreteElementB(this);
}

public interface IVisitor
{
    void VisitConcreteElementA(ConcreteElementA element);
    void VisitConcreteElementB(ConcreteElementB element);
}

public class ConcreteVisitor : IVisitor
{
    public void VisitConcreteElementA(ConcreteElementA element) =>
        Console.WriteLine("Visitor: processing ElementA");
    public void VisitConcreteElementB(ConcreteElementB element) =>
        Console.WriteLine("Visitor: processing ElementB");
}

// 使用例
IElement[] elements = { new ConcreteElementA(), new ConcreteElementB() };
var visitor = new ConcreteVisitor();
foreach (var elem in elements) elem.Accept(visitor);
```

### インタープリター（振る舞い系）

言語の文法をクラス階層で表現し、その言語の文を解釈・実行します。簡易スクリプトや式評価などに使います。

```csharp
public interface IExpression
{
    int Interpret(Dictionary<string, int> context);
}

public class Number : IExpression
{
    private readonly int _value;
    public Number(int value) => _value = value;
    public int Interpret(Dictionary<string, int> context) => _value;
}

public class Variable : IExpression
{
    private readonly string _name;
    public Variable(string name) => _name = name;
    public int Interpret(Dictionary<string, int> context) =>
        context.GetValueOrDefault(_name, 0);
}

public class Add : IExpression
{
    private readonly IExpression _left, _right;
    public Add(IExpression left, IExpression right) => (_left, _right) = (left, right);
    public int Interpret(Dictionary<string, int> context) =>
        _left.Interpret(context) + _right.Interpret(context);
}

// 使用例：x + 3 を x=5 で解釈
var context = new Dictionary<string, int> { ["x"] = 5 };
IExpression expr = new Add(new Variable("x"), new Number(3));
Console.WriteLine(expr.Interpret(context));
```

#### 構造系（7 パターン）

### アダプタ（構造系）

互換性のないインターフェースを持つクラスを、既存のクライアントが期待するインターフェースに適合させます。既存ライブラリや外部 API のラップに使います。

```csharp
// 古いプリンター：PrintText メソッドを持つ
public class LegacyPrinter
{
    public void PrintText(string text) => Console.WriteLine($"Legacy: {text}");
}

// 新しいシステムが期待するインターフェース
public interface IModernPrinter
{
    void PrintDocument(string content);
}

// LegacyPrinter を IModernPrinter に適合させる
public class PrinterAdapter : IModernPrinter
{
    private readonly LegacyPrinter _legacy;
    public PrinterAdapter(LegacyPrinter legacy) => _legacy = legacy;
    public void PrintDocument(string content) => _legacy.PrintText(content);
}

// 使用例：新しいコードは IModernPrinter だけに依存
void PrintReport(IModernPrinter printer, string report) => printer.PrintDocument(report);

var legacy = new LegacyPrinter();
var adapter = new PrinterAdapter(legacy);
PrintReport(adapter, "Report content");
```

### ブリッジ（構造系）

抽象と実装を分離し、それぞれを独立に拡張できるようにします。継承による組み合わせ爆発を防ぎます。

```csharp
// 描画の実装（プラットフォーム依存）
public interface IRenderer { string RenderCircle(double radius); }

public class VectorRenderer : IRenderer
{
    public string RenderCircle(double radius) =>
        $"Drawing a circle of radius {radius} as vector";
}

public class RasterRenderer : IRenderer
{
    public string RenderCircle(double radius) =>
        $"Drawing a circle of radius {radius} as pixels";
}

public abstract class Shape
{
    protected readonly IRenderer Renderer;
    protected Shape(IRenderer renderer) => Renderer = renderer;
    public abstract string Draw();
}

public class Circle : Shape
{
    private readonly double _radius;
    public Circle(IRenderer renderer, double radius) : base(renderer) => _radius = radius;
    public override string Draw() => Renderer.RenderCircle(_radius);
}

// 使用例：Shape と IRenderer を独立に組み合わせられる
var vectorCircle = new Circle(new VectorRenderer(), 5);
var rasterCircle = new Circle(new RasterRenderer(), 5);
Console.WriteLine(vectorCircle.Draw());
Console.WriteLine(rasterCircle.Draw());
```

### コンポジット（構造系）

部分と全体を同一のインターフェースで扱い、木構造の再帰的合成を実現します。ファイルシステムのディレクトリとファイル、UI のコンテナと要素などに使います。

```csharp
public interface IComponent
{
    string Operation();
}

public class Leaf : IComponent
{
    private readonly string _name;
    public Leaf(string name) => _name = name;
    public string Operation() => $"Leaf({_name})";
}

public class Composite : IComponent
{
    private readonly string _name;
    private readonly List<IComponent> _children = new();

    public Composite(string name) => _name = name;
    public void Add(IComponent c) => _children.Add(c);
    public void Remove(IComponent c) => _children.Remove(c);

    public string Operation() =>
        $"Composite({_name})[{string.Join(", ", _children.Select(c => c.Operation()))}]";
}

// 使用例：木構造の構築
var root = new Composite("root");
root.Add(new Leaf("A"));
var branch = new Composite("branch");
branch.Add(new Leaf("B"));
branch.Add(new Leaf("C"));
root.Add(branch);
Console.WriteLine(root.Operation());
```

### デコレータ（構造系）

既存のオブジェクトに動的に責任を追加します。サブクラスによる継承よりも柔軟に機能を組み合わせられます。

```csharp
public interface IDataSource
{
    void WriteData(string data);
    string ReadData();
}

public class FileDataSource : IDataSource
{
    private readonly string _filename;
    public FileDataSource(string filename) => _filename = filename;
    public void WriteData(string data) => File.WriteAllText(_filename, data);
    public string ReadData() => File.ReadAllText(_filename);
}

public class DataSourceDecorator : IDataSource
{
    protected readonly IDataSource Wrapped;
    public DataSourceDecorator(IDataSource source) => Wrapped = source;
    public virtual void WriteData(string data) => Wrapped.WriteData(data);
    public virtual string ReadData() => Wrapped.ReadData();
}

public class EncryptionDecorator : DataSourceDecorator
{
    public EncryptionDecorator(IDataSource source) : base(source) { }

    public override void WriteData(string data) => Wrapped.WriteData(Encrypt(data));
    public override string ReadData() => Decrypt(Wrapped.ReadData());

    private static string Encrypt(string data) => "encrypted:" + data;
    private static string Decrypt(string data) => data.Replace("encrypted:", "");
}

// 使用例：暗号化付きのファイルデータソース
IDataSource source = new EncryptionDecorator(new FileDataSource("data.txt"));
source.WriteData("secret");
```

### ファサード（構造系）

複数のサブシステムに対する複雑なインターフェースを、単純な窓口（ファサード）でまとめます。クライアントの利用を簡潔にします。

```csharp
public class DatabaseService
{
    public void Connect() => Console.WriteLine("DB connected");
    public List<object> Query(string sql) => new();
}

public class CacheService
{
    public string? Get(string key) => null;
    public void Set(string key, string value) { }
}

public class AuthService
{
    public bool ValidateToken(string token) => true;
}

// 複数サービスの複雑な初期化・利用を隠蔽
public class ApplicationFacade
{
    private readonly DatabaseService _db = new();
    private readonly CacheService _cache = new();
    private readonly AuthService _auth = new();

    public void Startup() => _db.Connect();

    public Dictionary<string, object>? GetUserData(string userId, string token)
    {
        if (!_auth.ValidateToken(token)) return null;
        var cacheKey = $"user:{userId}";
        var cached = _cache.Get(cacheKey);
        if (cached != null) return new() { ["cached"] = cached };
        var result = _db.Query($"SELECT * FROM users WHERE id = '{userId}'");
        if (result.Count > 0) _cache.Set(cacheKey, string.Join(",", result));
        return result.Count > 0 ? new() { ["data"] = result } : null;
    }
}

// クライアントはファサードだけを利用
var app = new ApplicationFacade();
app.Startup();
var data = app.GetUserData("user-123", "valid-token");
```

### フライウェイト（構造系）

共有可能な状態（ intrinsic state ）とオブジェクト固有の状態（ extrinsic state ）を分離し、メモリ使用量を削減します。大量の似たオブジェクトを扱うときに有効です。

```csharp
// 共有される樹木の種類（intrinsic state）
public class TreeType
{
    public string Name { get; }
    public string Color { get; }
    public string Texture { get; }
    public TreeType(string name, string color, string texture) =>
        (Name, Color, Texture) = (name, color, texture);
}

// 個々の樹木（extrinsic state を持つ）
public class Tree
{
    public int X { get; }
    public int Y { get; }
    public TreeType TreeType { get; }
    public Tree(int x, int y, TreeType treeType) => (X, Y, TreeType) = (x, y, treeType);
    public string Draw() => $"Tree({TreeType.Name}) at ({X}, {Y})";
}

// TreeType のプール。同じ種類は再利用
public static class TreeFactory
{
    private static readonly Dictionary<string, TreeType> _types = new();

    public static TreeType GetTreeType(string name, string color, string texture)
    {
        var key = $"{name}_{color}_{texture}";
        if (!_types.TryGetValue(key, out var type))
            _types[key] = type = new TreeType(name, color, texture);
        return type;
    }
}

// 使用例：1000 本の木でも TreeType は数種類だけ共有
var oak = TreeFactory.GetTreeType("Oak", "Green", "Rough");
for (var i = 0; i < 1000; i++)
{
    var tree = new Tree(i % 100, i / 100, oak);
}
```

### プロキシ（構造系）

オブジェクトへのアクセスを代理するオブジェクトを置き、遅延読み込み・アクセス制御・ロギングなどを追加します。

```csharp
public interface ISubject
{
    string Request();
}

// 重い処理を行う実体
public class RealSubject : ISubject
{
    public string Request() => "RealSubject: handling request";
}

// RealSubject へのアクセスを制御
public class Proxy : ISubject
{
    private readonly RealSubject _realSubject;
    private string? _cachedResult;

    public Proxy(RealSubject realSubject) => _realSubject = realSubject;

    public string Request()
    {
        if (_cachedResult == null)
        {
            Console.WriteLine("Proxy: delegating to RealSubject");
            _cachedResult = _realSubject.Request();
        }
        return _cachedResult;
    }
}

// 使用例
var real = new RealSubject();
var proxy = new Proxy(real);
Console.WriteLine(proxy.Request());
Console.WriteLine(proxy.Request());  // 2 回目はキャッシュから
```

---

## YAGNI（You Ain't Gonna Need It）

**「必要になるまで作らない」**

将来必要になるかもしれない機能を、現時点で実装しないという原則です。 premature optimization や over-engineering を防ぎ、シンプルさを保ちます。

### 悪い例

```csharp
public class UserService
{
    // 将来のマイクロサービス対応を想定した抽象化層（現時点では不要）
    private readonly IUserRepository _userRepository = UserRepositoryFactory.Create(
        backend: "postgresql",
        readReplicaEnabled: true,
        shardingStrategy: "consistent_hash"
    );
    // キャッシュ層（現時点では負荷要件が不明）
    private readonly IDistributedCache _cache = new DistributedCache(ttl: 3600, evictionPolicy: "LRU");
    // 将来の多言語対応を想定した i18n フレームワーク（未使用）
    private readonly II18nManager _i18n = new I18nManager(supportedLocales: new[] { "ja", "en", "zh" });

    public User GetUser(int userId)
    {
        // キャッシュ、リードレプリカ、シャーディング... 現時点で本当に必要か？
        return _userRepository.FindById(userId);
    }
}
```

まだ負荷要件も多言語対応の要求もない段階で、不要な抽象化・機能を積み重ねています。

### 良い例

```csharp
public class UserService
{
    private readonly IDbConnection _conn;

    public UserService(IDbConnection conn) => _conn = conn;

    public User? GetUser(int userId)
    {
        // シンプルなクエリ実行
        return _conn.QuerySingleOrDefault<User>("SELECT * FROM users WHERE id = @id", new { id = userId });
    }
}
```

現時点で必要な「ユーザー取得」だけを実装しています。将来、負荷が増えてキャッシュやレプリカが必要になった時点で、その要求に基づいて設計・実装を追加します。

---

## DRY（Don't Repeat Yourself）

**「繰り返しを避ける」**

同じ知識・ロジック・設定を複数箇所に重複して書かないようにします。変更時に一貫性を保ちやすくし、バグの温床を減らします。

### 悪い例

```csharp
// 複数箇所で同じ検証ロジックが重複
public User CreateUser(string name, string email)
{
    if (string.IsNullOrEmpty(name) || name.Length < 2)
        throw new ArgumentException("名前は2文字以上必要です");
    if (string.IsNullOrEmpty(email) || !email.Contains('@'))
        throw new ArgumentException("有効なメールアドレスを入力してください");
    // ...
}

public User UpdateUser(int userId, string name, string email)
{
    if (string.IsNullOrEmpty(name) || name.Length < 2)
        throw new ArgumentException("名前は2文字以上必要です");
    if (string.IsNullOrEmpty(email) || !email.Contains('@'))
        throw new ArgumentException("有効なメールアドレスを入力してください");
    // ...
}

public Customer RegisterCustomer(string name, string email)
{
    if (string.IsNullOrEmpty(name) || name.Length < 2)
        throw new ArgumentException("名前は2文字以上必要です");
    if (string.IsNullOrEmpty(email) || !email.Contains('@'))
        throw new ArgumentException("有効なメールアドレスを入力してください");
    // ...
}
```

検証ルールの変更（例：名前の最小長を 3 文字に変更）があると、複数箇所を修正し忘れるリスクがあります。

### 良い例

```csharp
// ユーザー入力の検証ロジックを1箇所に集約
static void ValidateUserInput(string name, string email)
{
    if (string.IsNullOrEmpty(name) || name.Length < 2)
        throw new ArgumentException("名前は2文字以上必要です");
    if (string.IsNullOrEmpty(email) || !email.Contains('@'))
        throw new ArgumentException("有効なメールアドレスを入力してください");
}

public User CreateUser(string name, string email)
{
    ValidateUserInput(name, email);
    // ...
}

public User UpdateUser(int userId, string name, string email)
{
    ValidateUserInput(name, email);
    // ...
}

public Customer RegisterCustomer(string name, string email)
{
    ValidateUserInput(name, email);
    // ...
}
```

検証ロジックを `validate_user_input` に集約し、呼び出し側はそこに委譲するだけにしています。ルール変更は 1 箇所の修正で済みます。

---

## まとめ

| 原則・パターン | 重視する観点                                               |
| -------------- | ---------------------------------------------------------- |
| **SOLID**      | 責務の分離、拡張性、置換可能性、抽象への依存               |
| **GoF**        | 再利用可能な設計パターンの適用による、構造と振る舞いの整理 |
| **YAGNI**      | 現時点で必要な機能に絞り、過剰な設計を避ける               |
| **DRY**        | 重複を避け、知識を 1 箇所に集約する                        |

これらは相互に関連しています。例えば、OCP を満たすためにストラテジーパターンを適用したり、DRY を守るために適切な抽象化（DIP）を行ったりします。状況に応じてバランスを取り、過度な抽象化（YAGNI 違反）にならないよう注意しながら適用することが重要です。
