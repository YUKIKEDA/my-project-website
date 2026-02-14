---
sidebar_position: 0
sidebar_label: 共通規約
---

# 共通の命名規約

本ドキュメントは、プログラミング言語に依存しない命名の基本原則をまとめたものです。C#、Python、C++ など言語固有の規約は各言語のページを参照してください。

---

## 基本原則

命名はコードの可読性と保守性に直結します。次の原則を常に意識してください。

| 原則       | 説明                                                     |
| ---------- | -------------------------------------------------------- |
| **明確さ** | 名前を見ただけで用途や意味が理解できること               |
| **一貫性** | プロジェクト内で同じ概念には同じ命名パターンを用いること |
| **検索性** | 検索しやすく、意図しない置換を招かないこと               |
| **簡潔さ** | 必要十分な長さに保ち、冗長さを避けること                 |

---

## 意味のある名前を選ぶ

名前は**何をするか**（意図）を表し、**何であるか**（実装の詳細）に囚われすぎないようにします。

### 良い例

- `elapsedTimeInSeconds` — 経過時間であることと単位が明確
- `userCount` — ユーザー数であることが分かる
- `isValid` — 妥当性を表すブール値
- `getOrderById` — 何を取得するか、どのキーで検索するかが明確

### 悪い例

- `d` — 何を表すか不明
- `data` — 抽象的すぎる
- `temp` — 一時的であることは分かるが、何の一時値か不明
- `flag` — 何のフラグか不明

---

## 意図を隠す名前を避ける

**マジックナンバー**や**魔法の文字列**は避け、定数や意味のある名前で表現します。

### 悪い例

```text
if (status == 1) { ... }
sleep(86400);
```

### 良い例

```text
if (status == OrderStatus.Pending) { ... }
sleep(SECONDS_PER_DAY);
```

---

## 発音しやすく、検索しやすい名前

- 発音できる名前はチームでの会話や説明をしやすくする
- 1 文字や 2 文字の名前は検索でヒットしにくいため、重要な概念には避ける

### 検索の観点

| 避ける名前                             | 理由                                           |
| -------------------------------------- | ---------------------------------------------- |
| 単一文字 `e`, `d`, `x`                 | 検索で大量にヒットし、目的の箇所を見つけにくい |
| 汎用的な名前 `data`, `info`, `handler` | プロジェクト内で多用され、絞り込みが難しい     |

---

## 変数・パラメータの命名

### スコープに応じた長さ

- **ローカル変数**（数行以内）：短めでも可（`i`, `j` はループカウンタで許容されることが多い）
- **クラスメンバ・パラメータ・広いスコープ**：意図が明確な長めの名前を推奨

### ループ変数

狭いスコープのループカウンタでは `i`, `j`, `k` が広く慣例として使われます。 nested ループでは意味のある名前を検討します。

```text
// 単純なループでは許容
for (i = 0; i < count; i++) { ... }

// ネストや複雑な処理では意味のある名前を推奨
for (rowIndex = 0; rowIndex < rows; rowIndex++) {
    for (colIndex = 0; colIndex < cols; colIndex++) { ... }
}
```

---

## ブール値の命名

ブール型の変数・プロパティは、Yes/No の質問に答えられる形にします。

### 推奨プレフィックス

| プレフィックス | 意味       | 例                          |
| -------------- | ---------- | --------------------------- |
| `is`           | 状態である | `isActive`, `isValid`       |
| `has`          | 何かを持つ | `hasPermission`, `hasItems` |
| `can`          | 〜できる   | `canEdit`, `canDelete`      |
| `should`       | 〜すべき   | `shouldRetry`, `shouldLog`  |
| `will`         | 〜する予定 | `willExpire`, `willNotify`  |

### 悪い例

- `status` — ブールかどうかも不明
- `flag` — 何のフラグか不明
- `valid` — `isValid` の方が疑問形として自然

---

## メソッド・関数の命名

### 動詞で始める

メソッド・関数は**動作**を表すため、動詞または動詞句で始めます。

| 意図       | 例                                     |
| ---------- | -------------------------------------- |
| 取得       | `getUser`, `findOrder`, `fetchData`    |
| 設定・更新 | `setName`, `updateStatus`, `save`      |
| 判定       | `isValid`, `hasPermission`, `contains` |
| 変換       | `toJson`, `toString`, `convert`        |
| 計算       | `calculateTotal`, `computeHash`, `sum` |
| 提供       | `provideConfig`, `supplyData`, `serve` |
| 生成       | `createOrder`, `buildReport`, `make`   |
| 削除       | `deleteUser`, `removeItem`             |

### 戻り値の型に合わせる

- ブールを返す：`is`, `has`, `can` などで始める
- コレクションを返す：複数形や `List`, `Items` などで意図を示す

---

## よく使う動詞の使い分け

メソッド・関数名で使う動詞には、似た意味のものがあります。ニュアンスの違いを理解し、プロジェクト内で一貫して使い分けましょう。

### 取得系：Get / Fetch / Retrieve / Read / Load

| 動詞      | ニュアンス                         | 典型的な用途                         | 例                          |
| --------- | ---------------------------------- | ------------------------------------ | --------------------------- |
| **Get**   | 単純に取得する。既にあるものを返す | プロパティアクセス、キャッシュから   | `getUser`, `getConfig`      |
| **Fetch** | 外部から取りに行く。非同期になりやすい | API 呼び出し、ネットワーク越しの取得 | `fetchUser`, `fetchFromApi` |
| **Retrieve** | 保管場所から取り出す。ややフォーマル | DB 問い合わせ、ストレージからの取得 | `retrieveOrder`, `retrieveFromCache` |
| **Read**  | 読み取り操作。I/O を伴う           | ファイル、ストリーム、デバイス       | `readFile`, `readConfig`    |
| **Load**  | メモリなどに読み込む。初期化のニュアンス | ファイル・データの読み込みと構築     | `loadImage`, `loadModule`   |

**使い分けの目安**

- ローカル・キャッシュから即座に返す → `Get`
- HTTP/API など外部リソースから取得 → `Fetch`（非同期の文脈でよく使う）
- DB やストレージから取得 → `Retrieve` または `Get`
- ファイルやストリームを読む → `Read`
- データを読み込んでオブジェクトを構築する → `Load`

---

### 設定・更新系：Set / Put / Update / Save / Store / Persist

| 動詞        | ニュアンス                         | 典型的な用途                     | 例                              |
| ----------- | ---------------------------------- | -------------------------------- | ------------------------------- |
| **Set**     | 値をセットする。単一プロパティ     | プロパティ代入、フラグの設定     | `setName`, `setEnabled`         |
| **Put**     | キーと値を置く。コレクション・ストア | Map、キーバリューストアへの格納 | `putItem`, `putInCache`         |
| **Update**  | 既存のものを部分的に更新           | レコード更新、差分適用           | `updateUser`, `updateStatus`    |
| **Save**    | 永続化する。一般的な保存           | DB 保存、ファイル保存、フォーム送信 | `saveChanges`, `saveFile`     |
| **Store**   | ストレージに格納する               | キャッシュ、DB、ストレージ       | `storeInCache`, `storeResult`   |
| **Persist** | 永続化する（やや技術的）           | ORM、トランザクションの永続化    | `persist`, `persistEntity`      |

---

### 生成系：Create / Build / Make / Generate / New

| 動詞        | ニュアンス                         | 典型的な用途                     | 例                              |
| ----------- | ---------------------------------- | -------------------------------- | ------------------------------- |
| **Create**  | 新規作成。DB レコード、オブジェクト | エンティティの新規作成           | `createUser`, `createOrder`     |
| **Build**   | 段階的に構築する。ビルダーパターン | 複雑なオブジェクトの組み立て     | `buildQuery`, `buildReport`     |
| **Make**    | 作る。やや口語的                   | ファクトリ、単純な生成           | `makeCopy`, `makeUrl`           |
| **Generate**| 自動生成する。ルールに基づく       | ID、トークン、レポート、コード   | `generateId`, `generateReport`  |
| **New**     | コンストラクタ・インスタンス化     | 言語によってはコンストラクタ名   | `new()`（コンストラクタ）       |

---

### 検索・検出系：Find / Search / Lookup / Locate / Query

| 動詞      | ニュアンス                         | 典型的な用途                     | 例                              |
| --------- | ---------------------------------- | -------------------------------- | ------------------------------- |
| **Find**  | 見つける。結果が 0 または 1 件想定 | 主キー検索、単一結果の取得       | `findUser`, `findById`          |
| **Search**| 検索する。複数結果を想定           | 全文検索、条件検索               | `searchProducts`, `searchDocs`  |
| **Lookup**| ルックアップ。キーで値を参照       | 辞書、キャッシュ、テーブル参照   | `lookupUser`, `lookupConfig`    |
| **Locate**| 位置・場所を特定する               | ファイルパス、要素の位置         | `locateFile`, `locateElement`   |
| **Query** | 問い合わせる。DB や API へのクエリ | データベース、API クエリ         | `queryUsers`, `queryDatabase`   |

---

### 削除系：Delete / Remove / Clear / Destroy

| 動詞      | ニュアンス                         | 典型的な用途                     | 例                              |
| --------- | ---------------------------------- | -------------------------------- | ------------------------------- |
| **Delete**| 論理・物理削除。永続的な削除       | DB レコード削除、ファイル削除    | `deleteUser`, `deleteFile`      |
| **Remove**| 取り除く。集合から外す             | リストから要素を削除、関連解除   | `removeItem`, `removeFromList`  |
| **Clear** | 中身を空にする                     | コレクションのクリア、キャッシュ | `clearCache`, `clearSelection`  |
| **Destroy**| 破棄する。リソース解放             | オブジェクトの破棄、メモリ解放   | `destroy`, `destroyConnection`  |

---

### 追加系：Add / Insert / Append / Push / Register / Subscribe

| 動詞         | ニュアンス                         | 典型的な用途                     | 例                              |
| ------------ | ---------------------------------- | -------------------------------- | ------------------------------- |
| **Add**      | 追加する。汎用的                   | コレクションへの追加             | `addItem`, `addUser`            |
| **Insert**   | 挿入する。位置を指定               | 配列・DB への挿入                | `insertAt`, `insertRecord`      |
| **Append**   | 末尾に追加する                     | 文字列、リストの末尾追加         | `appendText`, `appendToLog`     |
| **Push**     | スタックに積む                     | スタック操作、一部のコレクション | `push`, `pushNotification`      |
| **Register** | 登録する。登録簿に載せる           | サービス、コールバック、イベント | `registerService`, `registerHandler` |
| **Subscribe**| 購読・登録する。通知を受け取る     | イベント、Pub/Sub、通知          | `subscribeToEvents`, `subscribe` |

---

### 変換・解析系：Convert / Transform / Parse / Serialize / Deserialize

| 動詞          | ニュアンス                         | 典型的な用途                     | 例                              |
| ------------- | ---------------------------------- | -------------------------------- | ------------------------------- |
| **Convert**   | 形式・型を変換する                 | 単位変換、型変換                 | `convertToJson`, `convertUnits` |
| **Transform** | 形を変える。データの変換           | マッピング、パイプライン         | `transformData`, `transformMap` |
| **Parse**     | 文字列などを解釈して構造化         | パーサー、文字列解析             | `parseJson`, `parseDate`        |
| **Serialize** | 直列化する。オブジェクト→バイト列  | シリアライゼーション             | `serialize`, `serializeToJson`  |
| **Deserialize** | 逆直列化。バイト列→オブジェクト | デシリアライゼーション           | `deserialize`, `deserializeFromJson` |

---

### 計算・算出系：Calculate / Compute / Evaluate / Sum / Count

| 動詞        | ニュアンス                         | 典型的な用途                     | 例                              |
| ----------- | ---------------------------------- | -------------------------------- | ------------------------------- |
| **Calculate** | 計算する。数式・ロジックに基づく | 価格、税額、合計、差分など       | `calculateTotal`, `calculateTax` |
| **Compute** | 算出する。やや技術的・数値処理     | アルゴリズム、統計、集計         | `computeHash`, `computeAverage` |
| **Evaluate** | 評価する。式や条件を評価           | 式の評価、スコア算出、判定       | `evaluateExpression`, `evaluateScore` |
| **Sum**     | 合計する。加算に特化               | 数値の合計、集計                 | `sumPrices`, `sumQuantities`    |
| **Count**   | 数を数える。件数・個数を取得       | 件数取得、カウント               | `countItems`, `countUsers`      |

**使い分けの目安**

- ビジネスロジックの計算（価格、税など）→ `Calculate`
- 技術的な算出（ハッシュ、統計など）→ `Compute`
- 式・条件の評価 → `Evaluate`
- 加算のみに特化 → `Sum`
- 件数・個数の取得 → `Count`

---

### 提供・供給系：Provide / Supply / Offer / Serve / Expose

| 動詞        | ニュアンス                         | 典型的な用途                     | 例                              |
| ----------- | ---------------------------------- | -------------------------------- | ------------------------------- |
| **Provide** | 提供する。必要なものを与える       | API、サービス、データの提供      | `provideConfig`, `provideAccess` |
| **Supply**  | 供給する。不足を補う               | データ、リソースの供給           | `supplyData`, `supplyCredentials` |
| **Offer**   | 提供する。選択肢として差し出す     | 機能、オプションの提供           | `offerDiscount`, `offerOptions` |
| **Serve**   | 提供する。サーバ・サービスの役割   | API エンドポイント、リクエスト処理 | `serveRequest`, `serveStatic`   |
| **Expose**  | 公開する。内部を外部に晒す         | API 公開、プロパティの露出       | `exposeApi`, `exposeMethod`     |

**使い分けの目安**

- 一般的な提供 → `Provide`
- 不足分を補う供給 → `Supply`
- オプション・選択肢として差し出す → `Offer`
- サーバがリクエストを処理する → `Serve`
- 内部実装を外部に公開する → `Expose`

---

### 判定・検証系：Validate / Verify / Check / Is / Has / Contains

| 動詞       | ニュアンス                         | 典型的な用途                     | 例                              |
| ---------- | ---------------------------------- | -------------------------------- | ------------------------------- |
| **Validate** | 入力・形式が正しいか検証           | バリデーション、入力チェック     | `validateInput`, `validateEmail` |
| **Verify** | 事実・状態を確認する               | 認証、整合性チェック             | `verifyToken`, `verifySignature` |
| **Check**  | チェックする。汎用的な判定         | 存在チェック、条件チェック       | `checkExists`, `checkPermission` |
| **Is**     | 〜であるか（状態）                 | ブールプロパティ                 | `isValid`, `isEmpty`            |
| **Has**    | 〜を持っているか                   | ブールプロパティ                 | `hasPermission`, `hasItems`     |
| **Contains** | 含むか                             | コレクション・文字列の包含       | `containsKey`, `containsValue`  |

---

### 初期化・制御系：Initialize / Setup / Configure / Start / Stop / Enable / Disable

| 動詞         | ニュアンス                         | 典型的な用途                     | 例                              |
| ------------ | ---------------------------------- | -------------------------------- | ------------------------------- |
| **Initialize** | 初期化する                         | コンストラクタ後、リソース準備   | `initialize`, `initializeDb`    |
| **Setup**    | セットアップする。環境・依存の準備 | テスト、アプリ起動時             | `setup`, `setupTestEnvironment` |
| **Configure**| 設定する。設定の適用               | コンフィグ適用、オプション設定   | `configure`, `configureLogging` |
| **Start**    | 開始する                           | サービス、プロセス、タイマー     | `startServer`, `startTimer`     |
| **Stop**     | 停止する                           | サービス、プロセス               | `stopServer`, `stopTimer`       |
| **Enable**   | 有効化する                         | 機能、オプションのオン           | `enableFeature`, `enableCache`  |
| **Disable**  | 無効化する                         | 機能、オプションのオフ           | `disableFeature`, `disableLog`  |

---

### 表示・表示制御系：Show / Display / Render / Hide / Open / Close

| 動詞      | ニュアンス                         | 典型的な用途                     | 例                              |
| --------- | ---------------------------------- | -------------------------------- | ------------------------------- |
| **Show**  | 表示する。見せる                   | UI 表示、ダイアログ表示          | `showDialog`, `showMessage`     |
| **Display** | 表示する。ややフォーマル           | 画面・UI への表示                | `displayResults`, `displayError`|
| **Render**| 描画する。レンダリング             | 画面描画、HTML 生成              | `render`, `renderView`          |
| **Hide**  | 隠す                               | UI 要素の非表示                  | `hidePanel`, `hideTooltip`      |
| **Open**  | 開く                               | ファイル、接続、モーダル         | `openFile`, `openConnection`    |
| **Close** | 閉じる                             | ファイル、接続、モーダル         | `closeFile`, `closeDialog`      |

---

### 送信・通知系：Send / Post / Submit / Notify / Raise / Trigger

| 動詞      | ニュアンス                         | 典型的な用途                     | 例                              |
| --------- | ---------------------------------- | -------------------------------- | ------------------------------- |
| **Send**  | 送る。汎用的                       | メール、メッセージ、リクエスト   | `sendEmail`, `sendRequest`      |
| **Post**  | 投稿・送信する。HTTP POST のイメージ | API 投稿、データ送信           | `postData`, `postComment`       |
| **Submit**| 提出する。フォーム送信             | フォーム送信、申請               | `submitForm`, `submitOrder`     |
| **Notify**| 通知する                           | イベント通知、観察者への通知     | `notifyListeners`, `notifyUser` |
| **Raise** | イベントを発生させる               | イベント発火（C# など）          | `raiseEvent`, `onErrorRaised`   |
| **Trigger** | トリガーする。引き金を引く       | イベント、ワークフロー           | `triggerEvent`, `triggerBuild`  |

---

### コピー・移動系：Copy / Clone / Duplicate / Move / Transfer

| 動詞         | ニュアンス                         | 典型的な用途                     | 例                              |
| ------------ | ---------------------------------- | -------------------------------- | ------------------------------- |
| **Copy**     | コピーする                         | ファイル、データの複製           | `copyFile`, `copyToClipboard`   |
| **Clone**    | クローンする。深い複製             | オブジェクトの複製、Git          | `clone`, `cloneObject`          |
| **Duplicate**| 重複を作る                         | レコードの複製、UI での複製      | `duplicateRecord`, `duplicate`  |
| **Move**     | 移動する                           | ファイル、要素の移動             | `moveFile`, `moveItem`          |
| **Transfer** | 転送する。別の場所へ移す           | データ転送、所有権の移転         | `transferOwnership`, `transferData` |

---

### 比較・照合系：Compare / Match / Equals / Diff

| 動詞       | ニュアンス                         | 典型的な用途                     | 例                              |
| ---------- | ---------------------------------- | -------------------------------- | ------------------------------- |
| **Compare** | 比較する。2 つ以上の差異を調べる  | 値の比較、差分検出               | `compareVersions`, `compareDates` |
| **Match**  | 一致する。パターンや条件に合う     | 正規表現、パターンマッチング     | `matchPattern`, `matchRegex`     |
| **Equals** | 等しいか判定する                   | 同値比較                         | `equals`, `isEqualTo`            |
| **Diff**   | 差分を取る。違いを算出する         | テキスト差分、変更点の抽出       | `diffFiles`, `diffText`          |

---

### 結合・集約系：Merge / Combine / Aggregate / Join

| 動詞        | ニュアンス                         | 典型的な用途                     | 例                              |
| ----------- | ---------------------------------- | -------------------------------- | ------------------------------- |
| **Merge**   | マージする。2 つを 1 つに統合      | ブランチ、リスト、データの統合   | `mergeBranches`, `mergeLists`   |
| **Combine** | 結合する。複数を組み合わせる       | 文字列、データの結合             | `combineStrings`, `combineResults` |
| **Aggregate** | 集約する。まとめて集計             | グループ化、集計処理             | `aggregateByDate`, `aggregateCount` |
| **Join**    | 結合する。テーブル・コレクションの結合 | DB の JOIN、文字列連結         | `joinTables`, `joinWithSeparator` |

---

### フィルタ・ソート系：Filter / Sort / Order / Select

| 動詞       | ニュアンス                         | 典型的な用途                     | 例                              |
| ---------- | ---------------------------------- | -------------------------------- | ------------------------------- |
| **Filter** | フィルタする。条件で絞り込む       | 条件に合う要素の抽出             | `filterByStatus`, `filterActive` |
| **Sort**   | 並べ替える                         | 昇順・降順のソート               | `sortByDate`, `sortByName`       |
| **Order**  | 並べる。順序を付ける               | ソート（`Sort` とほぼ同義）      | `orderByPrice`, `orderById`      |
| **Select** | 選択する。条件で選び出す           | クエリでの選択、UI の選択        | `selectItems`, `selectAll`       |

---

### その他のよく使う動詞

| 動詞       | 意味・用途                         | 例                              |
| ---------- | ---------------------------------- | ------------------------------- |
| **Try**    | 試す。失敗時に例外ではなく戻り値   | `tryParse`, `tryGetValue`       |
| **Ensure** | 確実にする。保証する               | `ensureDirectoryExists`         |
| **Resolve**| 解決する。パス・依存関係の解決     | `resolvePath`, `resolveDependency` |
| **Apply**  | 適用する                           | `applyChanges`, `applyPatch`    |
| **Execute**| 実行する                           | `executeQuery`, `executeCommand`|
| **Invoke** | 呼び出す                           | `invoke`, `invokeCallback`      |
| **Handle** | 処理する。イベントや例外           | `handleError`, `handleRequest`  |
| **Process**| 処理する。一連の処理               | `processOrder`, `processQueue`  |
| **Obtain** | 入手する。ややフォーマルな取得     | `obtainLock`, `obtainToken`     |
| **Acquire**| 取得する。リソースの獲得           | `acquireResource`, `acquireLock`|
| **Release**| 解放する。リソースの解放           | `releaseLock`, `releaseResource`|
| **Cancel** | キャンセルする。取り消す           | `cancelOrder`, `cancelRequest`  |
| **Refresh**| 更新する。再読み込み               | `refreshData`, `refreshCache`   |
| **Synchronize** | 同期する。状態を揃える        | `synchronizeData`, `syncState`  |

---

### プロジェクト内での一貫性

上記の使い分けは一般的な慣例ですが、**プロジェクトやチームごとのルールが最優先**です。

- 既存コードで `Fetch` を多用している → 新規も `Fetch` に揃える
- REST クライアントで `Get`/`Post` に揃えている → そちらを優先
- フレームワークの慣例（例：`.NET` の `GetAsync`、React の `fetch`）に従う

「このプロジェクトでは取得は `Get` に統一する」など、チームでルールを決めておくと、コードの一貫性が保たれます。

---

## 型・クラスの命名

### 名詞または名詞句

型・クラスは**概念**を表すため、名詞で命名します。

| 種類           | 例                              |
| -------------- | ------------------------------- |
| エンティティ   | `User`, `Order`, `Product`      |
| サービス       | `UserService`, `OrderProcessor` |
| 値オブジェクト | `EmailAddress`, `Money`         |

### インターフェース・抽象型

言語によって慣例は異なりますが、次のようなパターンがよく使われます。

- `I` プレフィックス（C#, TypeScript など）: `IRepository`, `IUserService`
- 形容詞・能力表現: `Serializable`, `Comparable`
- `able` サフィックス: `Comparable`, `Iterable`

---

## 定数の命名

定数は**変更されない値**であることを名前で示すと分かりやすくなります。

- 意味のある名前を使う（マジックナンバーを避ける）
- 言語の慣例に従う（`UPPER_SNAKE_CASE`, `PascalCase` など）
- 単位や文脈が分かるようにする

```text
// 良い例
MAX_RETRY_COUNT = 3
DEFAULT_TIMEOUT_SECONDS = 30
PI = 3.14159
```

---

## コレクション・複数の命名

複数の要素を持つ変数には、複数形や集合を示す名前を使います。

### 良い例

- `users`, `items`, `orders`
- `userList`, `orderCollection`（型が分かる場合）
- `activeOrders`, `pendingItems`（状態を付与する場合）

### 避ける例

- `user`（複数なのに単数形）
- `data`（何の集合か不明）

---

## 略語の扱い

### 一般的に認知されている略語は使用可

広く知られた略語は可読性を損なわない限り使って構いません。

| 使用可       | 避ける                            |
| ------------ | --------------------------------- |
| `id`         | `identifier` を `ident` にする    |
| `url`, `uri` | `uniformResourceLocator`          |
| `max`, `min` | `maximum`, `minimum` を略しすぎる |
| `num`, `cnt` | 文脈によっては `count` が明確     |

### 一貫性

略語を使う場合は、プロジェクト内で統一します。同じ概念に `number` と `num` を混在させないようにします。

---

## ファイル・ディレクトリの命名

### 共通の原則

- **一貫性**：プロジェクト内で同じ規則に従う
- **検索しやすい**：意図が分かる名前
- **環境差**：大文字小文字の区別や文字コードに注意（特にクロスプラットフォーム時）

### よく使われる規則

| 規則           | 例                            | 主な用途          |
| -------------- | ----------------------------- | ----------------- |
| ケバブケース   | `user-service`, `order-api`   | URL、パッケージ名 |
| スネークケース | `user_service`, `setup_utils` | Python、C など    |
| PascalCase     | `UserService`, `OrderApi`     | C#, Java など     |

言語やフレームワークの慣例に従うことが優先です。

---

## 避けるべき命名

| 避けること           | 理由                                        |
| -------------------- | ------------------------------------------- |
| 似た名前の併存       | `user`, `users`, `userData` の混在など      |
| ノイズワード         | `UserData`, `UserInfo`, `UserObject` の重複 |
| エンコーディング     | `strName`, `intCount`（型を名前に埋め込む） |
| ハンガリアン記法     | 現代では IDE が型を表示するため不要         |
| 冗長なプレフィックス | `theUser`, `aUser`（冠詞を付ける）          |

---

## まとめ

- 名前は**意図**を表し、実装の詳細に依存しすぎない
- **ブール**は `is`/`has`/`can` などで Yes/No が分かる形にする
- **メソッド・関数**は動詞で始める
- **型・クラス**は名詞で命名する
- **略語**は広く認知されたものに限定し、一貫して使う
- **検索しやすさ**と**チーム内の一貫性**を常に意識する

各言語の詳細な規約（大文字小文字、プレフィックス、ファイル名など）は、該当する言語のコーディング規約ページを参照してください。
