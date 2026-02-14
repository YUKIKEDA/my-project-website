---
sidebar_position: 2
sidebar_label: WPF UI設計ガイドライン
---

# WPF UI設計ガイドライン

本ドキュメントは、WPF アプリケーションの UI を設計・実装する際に守るべき**理念**と**実践**をまとめたものです。  
**「UI = View(state)」**を中核に、**副作用の分離**と**コンポーネント化**を骨の髄まで貫くことで、テスト可能で保守しやすく、一貫した振る舞いを持つ UI を実現します。

---

## 設計の心臓：UI = View(state)

WPF の UI 設計で最も重要な理念は、次の一言に集約されます。

> **UI は状態の純粋な関数である。同じ状態を与えれば、常に同じ見た目・同じ振る舞いが得られる。**

式で表すと **`UI = View(state)`** です。View は「今の状態」だけを見て描画し、状態に隠れた変数や「どこか別の場所に持った真実」に依存しません。

### なぜこれが重要か

| 観点 | 説明 |
|------|------|
| **予測可能性** | 状態が分かれば UI が一意に決まるため、デバッグ・仕様の把握が容易になる |
| **テスト容易性** | 状態を渡すだけで UI の結果を検証できる。GUI を起動せずに ViewModel の状態をテストできる |
| **時間に依存しない** | 同じ状態を再現すれば、いつでも同じ画面を再現できる（ログ・リプレイ・スナップショットに有利） |
| **副作用的なバグの排除** | 「ボタンを押した順番で表示が変わる」「別ウィンドウを開いたら値が変わる」といった不可解な事象を防ぐ |

### 状態とは何か

ここでいう**状態（state）**とは、**その画面・そのコンポーネントを一意に定義するために必要なデータのすべて**です。

- 表示する値（テキスト、リスト、選択項目）
- ローディング中かどうか、エラーがあるかどうか
- 編集可能か、ボタンが有効かどうか
- モーダルやサブ画面の「開いている/閉じている」などの UI 状態

状態に含めないものは次のとおりです。

- ユーザーが「これから何をするか」（クリックなどの**イベント**として扱う）
- ファイル・DB・ネットワークなどの**副作用の結果**（状態更新の**入力**にはするが、View は更新後の状態だけを見る）

### 理念を破る例と正す例

#### 悪い例：View やコードビハインドが「状態」を持ち、View(state) になっていない

```csharp
// コードビハインドで独自のフラグやキャッシュを持っている
public partial class OrderWindow : Window
{
    private bool _userConfirmed;           // 状態が View 側に分散
    private List<OrderItem> _cachedItems;   // 真実の源が ViewModel と二重化
    private int _lastSelectedIndex = -1;   // 選択状態が View に隠れている

    private void OnListSelectionChanged(object sender, SelectionChangedEventArgs e)
    {
        _lastSelectedIndex = ListBox.SelectedIndex;
        if (_lastSelectedIndex >= 0)
            DetailPanel.Visibility = Visibility.Visible;  // 状態ではなく「前回の操作」で表示を決めている
        else
            DetailPanel.Visibility = Visibility.Collapsed;
    }
}
```

- 状態が View と ViewModel に分散し、「今の画面がどういう状態か」が一箇所にまとまっていない。
- 同じ「状態」を再現するには、同じ操作手順を再現する必要があり、`View(state)` の考え方に反する。

#### 良い例：状態は ViewModel に一元化し、View はその反映だけを行う

```csharp
// ViewModel：状態の唯一の源
public class OrderViewModel : INotifyPropertyChanged
{
    private int _selectedIndex = -1;
    public int SelectedIndex
    {
        get => _selectedIndex;
        set { _selectedIndex = value; OnPropertyChanged(); OnPropertyChanged(nameof(IsDetailVisible)); }
    }

    public bool IsDetailVisible => SelectedIndex >= 0;  // 状態から導出される「表示すべきか」
}
```

```xml
<!-- View：状態をバインディングで反映するだけ。自身では状態を持たない -->
<ListBox SelectedIndex="{Binding SelectedIndex}" ... />
<StackPanel Visibility="{Binding IsDetailVisible, Converter={StaticResource BoolToVisibility}}">
    <!-- 詳細 -->
</StackPanel>
```

- 状態は ViewModel の `SelectedIndex` のみ。`IsDetailVisible` はその状態から導出される。
- View は「SelectedIndex と IsDetailVisible を表示する」だけなので、**UI = View(state)** が成立する。

### ViewModel は「純粋な State」ではない

**UI = View(state)** でいう「状態」は、**値の集まり**（データ）です。一方、**ViewModel はクラス**であり、コンストラクタやプロパティの getter で任意の処理を書けてしまいます。ここを曖昧にすると、「状態は ViewModel に置く」という説明だけから、**コンストラクタ内でリポジトリや API を呼んでデータ取得してしまう**ような実装が生まれ、テスト困難・保守性の低いコードが量産されます。

重要な区別は次のとおりです。

| 考え方 | 意味 |
|--------|------|
| **状態（State）** | その画面を一意に定義する**データ**。不変の値の集まりとして扱える。同じ状態を渡せば同じ UI になる。 |
| **ViewModel** | 状態を**保持し**、View に公開し、コマンドで**更新をオーケストレートする**オブジェクト。**状態の入れ物**ではあるが、自身が「純粋な状態」ではない。 |

したがって、

- **ViewModel のコンストラクタでは、データ取得・ファイル I/O・API 呼び出しなどの副作用を実行しない。**
- **初期状態は「外から渡す」か「明示的な Load 系コマンドの結果でセットする」かに限定する。**

こうすることで、

- テストでは「任意の初期状態」をコンストラクタやセッターで渡すだけで ViewModel を組み立てられ、DB やネットワークに依存しない。
- いつ・誰がデータを取得するかが明確になり、保守しやすい。

この「初期状態の注入」と「コンストラクタでデータ取得しない」ルールは、後述の**副作用の分離**で具体例とともに再度触れます。

---

## 一方向データフロー（Unidirectional Data Flow）

**UI = View(state)** を守るためには、**状態がどこで更新されるか**を明確にし、**一方向**に保つことが重要です。

### 原則

- **状態は一箇所（ViewModel / 状態ホルダー）にだけある。**
- **画面表示は「状態 → View」の一方通行で決まる。**
- **ユーザー操作や外部イベントは「イベント → コマンド/ユースケース → 状態更新」という経路だけを通す。**

```mermaid
flowchart LR
    S[State]
    V[View]
    E[Events]
    C[Commands / UseCase]
    S -->|" バインディング "| V
    E -->|" 実行 "| C
    C -->|" 状態更新 "| S
```

View は状態を**読む**だけです。状態を**書く**のは、コマンドやユースケースの結果として行い、View は「状態が変わったら通知を受け、再描画する」役割に徹します。

### 悪い例：双方向の依存や、View 経由での状態書き換え

- コードビハインドで `ViewModel.Items.Add(...)` を直接叩く。
- イベントハンドラ内で複数のプロパティを順番に書き、その「順序」に依存した表示にする。

これらは「状態の更新経路」が複数になり、**同じ状態を再現する**ことが難しくなります。

### 良い例：イベントはコマンドに集約し、状態更新はその中で一度だけ行う

```csharp
// ユーザー操作はすべて ICommand に集約
public ICommand AddItemCommand { get; }

// コマンドの実行結果だけが状態を更新する
private void OnAddItem()
{
    var newItem = _useCase.CreateNewItem();  // ドメイン/ユースケースに委譲
    Items = Items.Concat(new[] { newItem }).ToList();
    OnPropertyChanged(nameof(Items));
}
```

- 状態を更新するのは「コマンドの実行」という一本の経路だけ。
- 一方向データフローが保たれ、**UI = View(state)** と整合する。

---

## 副作用の分離

**副作用**とは、同じ入力でも「いつ・何回実行したか」や「外部環境」によって結果が変わる振る舞いです。例：ファイル I/O、DB アクセス、API 呼び出し、ダイアログ表示、時刻取得、乱数など。

### なぜ分離するか

- View と ViewModel を**純粋に「状態 → 表示」「イベント → 状態更新」**に近づけると、テストで状態だけを検証しやすくなる。
- 副作用を一箇所にまとめることで、差し替え（モック・スタブ）が容易になり、テストや環境切り替えがしやすくなる。

### 分離の考え方

| 役割 | 責務 | 副作用 |
|------|------|--------|
| **View** | 状態の表示と、ユーザー入力の「イベント」を ViewModel に渡す | 持たない（表示そのものは「状態の反映」なので、ここでは副作用に含めない） |
| **ViewModel** | 状態の保持、状態の導出、コマンドの**オーケストレーション** | 持たない。I/O やダイアログは**インターフェース経由**で依頼するだけ |
| **UseCase / Application** | ユースケースの実行、副作用の**呼び出しタイミング**の決定 | リポジトリ・外部サービスを**呼ぶ**が、実装はインフラに任せる |
| **Infrastructure** | ファイル・DB・API・ダイアログの**実装** | ここに集約する |

ViewModel は「ファイルを開く」「保存する」「メッセージを表示する」といった**依頼**だけを行い、実際の I/O や UI ダイアログは**インターフェースを注入されたサービス**が行うようにします。

### コンストラクタでデータ取得・I/O をしない

ViewModel は**状態の入れ物**ですが、クラスである以上コンストラクタに処理を書く余地があります。ここでデータフェッチや I/O を書いてしまうと、**生成時点で必ず副作用が走る**ため、テストでは毎回 DB/API を用意するかモックを複雑にしなければならず、保守性も落ちます。**初期状態は外から注入するか、明示的な Load コマンドでだけセットする**ようにしてください。

#### 悪い例：コンストラクタでリポジトリや API を呼んでいる

```csharp
public class OrderListViewModel : INotifyPropertyChanged
{
    public ObservableCollection<OrderItemViewModel> Items { get; }

    public OrderListViewModel(IOrderRepository repository)
    {
        _repository = repository;
        // コンストラクタでデータ取得 → 生成するたびに必ず I/O が走る。テストで「空の一覧」や「エラー状態」を再現しづらい
        var orders = _repository.GetAll();
        Items = new ObservableCollection<OrderItemViewModel>(
            orders.Select(o => new OrderItemViewModel(o)));
    }
}
```

- 単体テストで「一覧が空のとき」「ローディング中のとき」を検証するには、リポジトリのモックを細かく制御するか、実際の DB に依存することになる。
- ViewModel を「状態を渡して組み立てる」ことができず、**UI = View(state)** の「同じ状態なら同じ UI」をテストで再現しにくい。

#### 良い例（A）：初期状態をコンストラクタで受け取り、データ取得は呼び出し元が行う

```csharp
// 画面を開く側（Presenter / ナビゲーション / アプリケーション層）がデータ取得し、その結果で ViewModel を組み立てる
public class OrderListViewModel : INotifyPropertyChanged
{
    public ObservableCollection<OrderItemViewModel> Items { get; }

    public OrderListViewModel(IEnumerable<Order> initialOrders)
    {
        Items = new ObservableCollection<OrderItemViewModel>(
            initialOrders.Select(o => new OrderItemViewModel(o)));
    }
}

// 呼び出し元の例：ここで I/O を行い、取得結果を ViewModel に渡す
var orders = await _orderUseCase.LoadOrders();
var vm = new OrderListViewModel(orders);
```

- テストでは `new OrderListViewModel(Enumerable.Empty<Order>())` や任意のリストを渡すだけでよい。I/O は一切発生しない。
- 「初期状態」が呼び出し元から明示的に渡されるため、いつ・誰がデータを取得したかが明確。

#### 良い例（B）：初期状態は空などにし、Load コマンドで明示的に取得する

```csharp
public class OrderListViewModel : INotifyPropertyChanged
{
    public ObservableCollection<OrderItemViewModel> Items { get; } = new();
    public ICommand LoadCommand { get; }
    public bool IsLoading { get; private set; }

    public OrderListViewModel(ILoadOrdersUseCase loadUseCase)
    {
        LoadCommand = new RelayCommand(async () =>
        {
            IsLoading = true; OnPropertyChanged(nameof(IsLoading));
            try
            {
                var orders = await loadUseCase.Execute();
                Items.Clear();
                foreach (var o in orders)
                    Items.Add(new OrderItemViewModel(o));
            }
            finally
            {
                IsLoading = false; OnPropertyChanged(nameof(IsLoading));
            }
        });
    }
}
```

- コンストラクタでは**依存（ユースケース）の注入**だけ。データ取得は **LoadCommand の実行時**に限られる。
- テストでは `LoadCommand` を実行せずに ViewModel を組み立てれば「空の一覧」を、ユースケースをスタブにすれば「取得結果」を検証できる。

どちらのパターンでも、**「状態は外から入る」または「状態は明示的なコマンドの結果でだけ更新される」**ことを守れば、ViewModel がコンストラクタで副作用に縛られず、テスト可能で保守しやすい設計になります。

### 悪い例：ViewModel が直接副作用を実行している

```csharp
public class EditorViewModel
{
    public void Save()
    {
        var path = Microsoft.Win32.SaveFileDialog();  // 副作用：ダイアログ
        path.ShowDialog();
        File.WriteAllText(path.FileName, Content);    // 副作用：ファイル I/O
        MessageBox.Show("保存しました");              // 副作用：メッセージ
    }
}
```

- 単体テストで「保存が成功したときの状態」だけを検証することが難しく、ダイアログやファイルシステムに依存する。

### 良い例：副作用をインターフェースに切り出し、ViewModel は依頼だけ行う

```csharp
// 副作用はインターフェースの向こうに隠す
public interface IFileDialogService
{
    string ShowSaveDialog(string defaultName);
}

public interface IFileWriter
{
    void WriteAllText(string path, string content);
}

public interface IMessageService
{
    void ShowMessage(string message);
}

public class EditorViewModel
{
    private readonly IFileDialogService _dialog;
    private readonly IFileWriter _fileWriter;
    private readonly IMessageService _message;

    public EditorViewModel(IFileDialogService dialog, IFileWriter fileWriter, IMessageService message)
    {
        _dialog = dialog;
        _fileWriter = fileWriter;
        _message = message;
    }

    public void Save()
    {
        var path = _dialog.ShowSaveDialog("document.txt");
        if (string.IsNullOrEmpty(path)) return;

        _fileWriter.WriteAllText(path, Content);
        _message.ShowMessage("保存しました");
        // 状態の更新だけここで行う（例: LastSavedPath = path）
    }
}
```

- テスト時は `IFileDialogService` / `IFileWriter` / `IMessageService` をスタブに差し替えれば、**状態の変化だけ**を検証できる。
- 副作用が「境界」の向こうに分離され、**UI = View(state)** と**一方向データフロー**を壊さない。

### コマンドと副作用の流れ

```mermaid
sequenceDiagram
    participant U as User
    participant V as View
    participant VM as ViewModel
    participant UC as UseCase
    participant SVC as サービス(I/O)

    U->>V: クリック
    V->>VM: Command.Execute()
    VM->>UC: 処理依頼(状態やパラメータ)
    UC->>SVC: 読み書き・ダイアログなど
    SVC-->>UC: 結果
    UC-->>VM: 結果 or 更新すべき状態
    VM->>VM: 状態更新 (INotifyPropertyChanged)
    VM-->>V: バインディング経由で再描画
```

- ViewModel は「いつ・何を依頼するか」を決め、**状態を更新する**だけに集中する。
- 実際の I/O やダイアログはサービス層に分離され、**副作用の分離**が実現する。

---

## コンポーネント化

UI を**再利用可能で組み合わせ可能な単位**に分割し、それぞれが**明確な状態と責務**を持つようにすることをコンポーネント化といいます。WPF では UserControl、DataTemplate、スタイル・リソース、カスタムコントロールなどでこれを実現します。

### コンポーネントの原則

| 原則 | 説明 |
|------|------|
| **単一の責務** | 1 コンポーネントは 1 つの「表示・入力」のまとまりを担当する |
| **状態の局所化** | その画面だけで必要な状態は、その画面の ViewModel に持たせる。親は「子に渡す状態」と「子から受け取るイベント」だけを知る |
| **インターフェースの明確化** | コンポーネントの「入力」（バインディングするプロパティ）と「出力」（コマンド・イベント）をはっきりさせる |
| **再利用性** | 同じコンポーネントを別の画面・別のデータで使えるようにする。具体的なビジネスロジックは ViewModel や UseCase に寄せる |

### 入力と出力の分離

- **入力**: 親からバインディングで渡すプロパティ（表示データ、選択肢、有効/無効など）。つまり**状態**。
- **出力**: ユーザー操作に応じて親に伝えるもの。`ICommand` やイベントで「何が起きたか」だけを伝え、**状態をどう更新するか**は親（または親の ViewModel）が決める。

これにより、各コンポーネントは **UI = View(state)** を満たしつつ、親は「子の状態」を渡し、「子のイベント」を受け取って自分の状態を更新する、という一方向フローを保てます。

### 悪い例：巨大な 1 ビューにすべてを詰め込む

- 1 つの XAML にリスト・詳細・ツールバー・モーダルがすべて入り、コードビハインドで相互に参照し合う。
- 状態が複数コントロールに分散し、どの値が「真実」か分かりにくい。

### 良い例：画面をサブコンポーネントに分割し、バインディングで接続

```xml
<!-- 親ウィンドウ：子は「状態」と「コマンド」で接続 -->
<Grid>
    <Grid.RowDefinitions>
        <RowDefinition Height="Auto"/>
        <RowDefinition Height="*"/>
    </Grid.RowDefinitions>
    <local:ToolbarView Commands="{Binding ToolbarCommands}" />
    <local:ItemListView Items="{Binding Items}"
                        SelectedItem="{Binding SelectedItem}"
                        OpenDetailCommand="{Binding OpenDetailCommand}" />
</Grid>
```

```csharp
// 子コンポーネントの ViewModel：この画面専用の状態だけを持つ
public class ItemListViewModel
{
    public ObservableCollection<ItemViewModel> Items { get; }
    public ItemViewModel SelectedItem { get; set; }  // 選択状態はここに一元化
    public ICommand OpenDetailCommand { get; }
}
```

- ツールバーとリストが別コンポーネントになり、それぞれが自分の**状態**と**コマンド**だけを公開している。
- 親は「Items / SelectedItem / OpenDetailCommand」という**インターフェース**だけで子を扱い、一方向データフローを維持できる。

### DataTemplate によるリスト項目のコンポーネント化

リストの 1 行も「状態の見た目」のコンポーネントとみなせます。DataTemplate で見た目を定義し、データ（状態）はバインディングで渡します。

```xml
<DataTemplate DataType="{x:Type vm:OrderItemViewModel}">
    <StackPanel Orientation="Horizontal">
        <TextBlock Text="{Binding Name}" />
        <TextBlock Text="{Binding Price, StringFormat={}{0:C}}" />
        <Button Content="削除" Command="{Binding RemoveCommand}" />
    </StackPanel>
</DataTemplate>
```

- 各行は `OrderItemViewModel` という**状態**を受け取り、表示と「削除」コマンドだけを担当する。
- リスト全体の状態は親の ViewModel が持ち、各行のコマンドが親の状態を更新するようにすれば、**UI = View(state)** と一方向フローが保たれる。

### スタイル・リソースの共通化

色・フォント・マージン・コントロールの見た目は、スタイルやリソースとして 1 箇所に定義し、コンポーネントから参照します。これも「見た目の仕様」を一箇所にまとめるという意味で、状態の一貫性に近い考え方です。

- テーマやアクセシビリティの変更は、リソースの差し替えで一括対応できる。
- コンポーネントは「どのスタイルを適用するか」だけを指定し、具体的な色やサイズは持たない。

---

## MVVM と本ガイドラインの対応関係

WPF でよく使う **MVVM** は、上で述べた理念を実現するための**構成**です。

| MVVM の要素 | 本ガイドラインでの役割 |
|-------------|-------------------------|
| **Model**   | ドメインモデル・永続化されるデータ。状態の「中身」の定義。 |
| **ViewModel** | **状態を保持し** View に渡す。初期状態はコンストラクタで受け取るか Load 系コマンドでセットし、**コンストラクタでデータ取得はしない**。コマンドはサービス・ユースケースに依頼するだけ。 |
| **View**    | **UI = View(state)** の View。ViewModel の状態をバインディングで表示し、操作をコマンドに渡すだけ。状態を持たない。 |

- **データバインディング**は「状態 → View」の経路を宣言的に書くための仕組み。
- **INotifyPropertyChanged** は「状態が変わった」ことを View に伝え、再描画を促すための仕組み。
- **ICommand** は「ユーザー操作 → コマンド実行 → 状態更新」の経路を、View が直接 ViewModel のメソッドを叩かずに済むようにする仕組み。

つまり、MVVM を「状態の一元化」「一方向データフロー」「副作用の分離」のために正しく使うと、**UI = View(state)** が自然に満たされます。

### コードビハインドでやってよいこと・避けること

| やってよいこと | 避けること |
|----------------|------------|
| ビュー固有のアニメーション・レイアウトの微調整 | ビジネスロジック・状態の保持・I/O |
| バインディングでは表現しづらい、純粋に UI 的な補助（フォーカス制御など） | コントロール同士の直接参照による「表示の切り替え」 |
| デザイン時のサンプルデータの設定（Blend 等） | 本番の状態の取得・更新 |

コードビハインドにロジックや状態が増えてきたら、「その状態は ViewModel に移せないか」「その処理はコマンドやサービスに移せないか」を必ず検討してください。

---

## チェックリスト：設計の確認

実装やレビュー時に、次の点を確認すると、本ガイドラインに沿っているかどうかをチェックできます。

### UI = View(state)

- [ ] 画面の「見た目・有効/無効・表示/非表示」が、すべて ViewModel（または親から渡された状態）のプロパティから決まっているか
- [ ] 同じ状態を設定したときに、常に同じ表示になるか（再現可能か）
- [ ] View やコードビハインドに、「表示を決めるための独自のフラグやキャッシュ」を持っていないか

### 一方向データフロー

- [ ] 状態を更新しているのは、コマンド・ユースケース・サービスからの戻り値など、決まった経路だけか
- [ ] View が直接 ViewModel のプロパティを書き換えていないか（双方向バインディングで「意図した 1 つの状態」を書くのは可）

### 副作用の分離

- [ ] ViewModel 内で、ファイル・DB・API・ダイアログ・MessageBox を直接呼んでいないか
- [ ] それらはインターフェース経由で注入され、テストで差し替え可能か
- [ ] **ViewModel のコンストラクタでデータ取得や I/O をしていないか**（初期状態は注入または Load 系コマンドでだけセットする）

### コンポーネント化

- [ ] 1 つの画面・1 つの UserControl が担う責務は 1 つに近いか
- [ ] 子コンポーネントは「渡す状態」と「受け取るコマンド/イベント」だけで親と接続しているか
- [ ] リストの 1 行など、繰り返し部分は DataTemplate や別 ViewModel でコンポーネント化されているか

---

## まとめ

| 理念 | 実践 |
|------|------|
| **UI = View(state)** | 状態を ViewModel に一元化し、View はその状態をバインディングで反映するだけにする。View は状態を持たない。 |
| **一方向データフロー** | 状態 → View は読み取りのみ。更新はイベント → コマンド/ユースケース → 状態更新の経路だけにする。 |
| **副作用の分離** | ファイル・DB・API・ダイアログは ViewModel から直接呼ばず、インターフェースで注入し、テストで差し替え可能にする。**コンストラクタでデータ取得・I/O をしない**。初期状態は外から渡すか、Load 系コマンドでだけセットする。 |
| **コンポーネント化** | 画面を「入力（状態）と出力（コマンド）」が明確な単位に分割し、DataTemplate・UserControl・スタイルで再利用と一貫性を確保する。 |

これらの考え方を**骨の髄まで**貫くことで、WPF の UI は「予測可能で、テストしやすく、保守しやすい」ものになります。  
新しい画面やコントロールを追加するときも、**状態はどこにあり、誰が更新するか、副作用はどこで実行するか**を常に意識してください。
