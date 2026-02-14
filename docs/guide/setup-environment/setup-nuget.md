---
sidebar_position: 7
sidebar_label: nuget.exe
---

# nuget.exe のセットアップ

**nuget.exe** は NuGet のスタンドアロン コマンドラインツールです。CI や .NET Framework プロジェクトなどで `nuget restore` などを使う場合にセットアップします。

---

## 前提条件

- Windows 10 / 11 を利用していること

---

## 1. nuget.exe のインストール

CI スクリプトや .NET Framework 向けプロジェクトで `nuget.exe` を直接使う場合は、以下で取得します。

- **[公式ダウンロード](https://learn.microsoft.com/ja-jp/nuget/install-nuget-client-tools?tabs=windows)** で `nuget.exe` を取得し、任意のフォルダに配置して PATH を通す
- **winget**: `winget install Microsoft.NuGet --accept-package-agreements --accept-source-agreements`

### nuget.exe とは

`nuget.exe` は NuGet のスタンドアロン コマンドラインツールです。.NET SDK とは別に単体で配布されており、次のような場面で利用されます。

| 用途                            | 説明                                                                        |
| ------------------------------- | --------------------------------------------------------------------------- |
| **CI/CD パイプライン**          | ビルドエージェントに .NET SDK を入れずに `nuget restore` だけ実行したい場合 |
| **.NET Framework プロジェクト** | `packages.config` を使う従来型プロジェクトの復元                            |
| **パッケージの作成・公開**      | `.nupkg` のパックや nuget.org へのプッシュ                                  |
| **カスタムスクリプト**          | バッチや PowerShell から NuGet 操作を呼び出したい場合                       |

.NET Core / .NET 5 以降のプロジェクトでは `dotnet restore` の利用を推奨します。`nuget.exe` は主にレガシー環境や CI で必要なときに向いています。

### nuget.exe の主なコマンド例

```powershell
# ソリューションのパッケージを復元
nuget restore YourSolution.sln

# プロジェクト単体の復元
nuget restore YourProject.csproj

# パッケージのプッシュ（API キーが必要）
nuget push YourPackage.nupkg -Source https://api.nuget.org/v3/index.json -ApiKey YOUR_API_KEY

# パッケージのパック（.nuspec から .nupkg を作成）
nuget pack YourPackage.nuspec

# ソース一覧の表示
nuget sources List

# ソースの追加
nuget sources Add -Name "MyFeed" -Source https://your-feed/v3/index.json

# バージョン確認
nuget help
```

### nuget.exe の config ファイル

`nuget.exe` は以下の場所に `NuGet.Config` を探します。

1. プロジェクトディレクトリ内の `nuget.config` または `NuGet.Config`
2. ソリューションの親ディレクトリを上方向に辿った `nuget.config`
3. `%APPDATA%\NuGet\NuGet.Config`（ユーザー全体の設定）

`nuget sources` で追加したソースは通常、ユーザー設定ファイルに保存されます。

### CI で nuget.exe を使う例

GitHub Actions や Azure DevOps などで `nuget.exe` を利用する場合は、ツールをダウンロードしてから復元します。

```yaml
# GitHub Actions の例（抜粋）
- name: Download nuget.exe
  run: |
    Invoke-WebRequest -Uri https://dist.nuget.org/win-x86-commandline/latest/nuget.exe -OutFile nuget.exe

- name: Restore packages
  run: ./nuget restore YourSolution.sln
```

プロジェクトによっては .NET SDK の `dotnet restore` を使う方がシンプルです。`nuget.exe` が必要かどうかは、対象プロジェクトの形式（`packages.config` か `PackageReference` か）で判断してください。

---

## 2. インストールの確認

```powershell
nuget
```

ヘルプが表示されれば PATH が通っており、`nuget.exe` が利用可能です。

---

## 3. パッケージソースの設定

社内 NuGet フィードを使う場合は `nuget sources Add -Name "MyFeed" -Source <URL>` で追加します。プロジェクトで `nuget.config` をリポジトリに含めている場合はその設定が優先されます。

---

## 4. プロキシの設定

社内ネットワークでプロキシ経由のアクセスが必要な場合は、以下のいずれかで設定します。

### 環境変数で指定

```powershell
$env:HTTP_PROXY = "http://proxy.example.com:8080"
$env:HTTPS_PROXY = "http://proxy.example.com:8080"
```

### NuGet.Config で指定

`%APPDATA%\NuGet\NuGet.Config` またはプロジェクト内の `nuget.config` に次を追加します。

```xml
<configuration>
  <config>
    <add key="http_proxy" value="http://proxy.example.com:8080" />
    <add key="https_proxy" value="http://proxy.example.com:8080" />
  </config>
</configuration>
```

認証付きプロキシの場合は `http://ユーザー名:パスワード@proxy.example.com:8080` のように指定できます（パスワードに特殊文字が含まれる場合は URL エンコードしてください）。

---

## 次のステップ

- [エディタ/IDEのインストール](./setup-editor.md) でソリューションを開き、`nuget restore` で復元を確認する
- トラブル時はチームの問い合わせ窓口まで連絡してください
