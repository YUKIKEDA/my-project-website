---
sidebar_position: 1
sidebar_label: エディタ/IDEのインストール
---

# エディタ/IDE の環境構築手順

本プロジェクトでは **Visual Studio Code（VSCode）** と **Visual Studio 2022** の両方が必要です。以下の手順で両方の環境を構築してください。

---

## Visual Studio Code（VSCode）【推奨】

**推奨**エディタです。軽量で Python / フロントエンド / マルチ言語を扱いやすく、拡張機能で .NET / C++ 開発も可能です。

### 1. ダウンロード・インストール

1. [VSCode のダウンロードページ](https://code.visualstudio.com/Download) にアクセスする
2. **Windows** 用の **User Installer**（推奨）または **System Installer** をダウンロード
3. インストーラーを実行し、以下を推奨
   - 「**PATH に追加**」にチェック（ターミナルから `code` コマンドで起動可能にする）
   - 「**ファイルの関連付け**」で関連付けたい拡張子を選択
4. インストールを完了する

### 2. 初回起動時

- **アカウントの設定**: 左サイドバー下部の **アカウント** アイコンから、GitHub / Microsoft などのアカウントでサインインする（設定の同期・拡張機能のライセンス確認に利用）
- プロジェクトフォルダーは **ファイル** → **フォルダーを開く** でリポジトリのルートを開く

### 3. 推奨拡張機能のインストール

**表示** → **拡張機能**（または `Ctrl+Shift+X`）で次の拡張機能をインストールしてください。

| 拡張機能名                           | 拡張機能 ID                           | 用途                                    |
| ------------------------------------ | ------------------------------------- | --------------------------------------- |
| **Ruff**                             | `ms-python.ruff`                      | Python のリント・フォーマット           |
| **Python**                           | `ms-python.python`                    | Python の実行・デバッグ・リント         |
| **Python Debugger**                  | `ms-python.debugpy`                   | Python のデバッグ                       |
| **Python Environment Manager**       | `ms-python.vscode-python-env-manager` | Python 環境（venv/conda）の管理         |
| **CMake Tools**                      | `ms-vscode.cmake-tools`               | CMake のビルド・デバッグ                |
| **C/C++ Extension Pack**             | `ms-vscode.cpptools-extension-pack`   | C/C++ 開発用拡張の一括インストール      |
| **autoDocstring**                    | `njpwerner.autodocstring`             | Python ドキュメント文字列の自動作成     |
| **Pylance**                          | `ms-python.vscode-pylance`            | Python の型チェック・補完               |
| **Draw.io Integration**              | `hediet.vscode-drawio`                | 図の作成・編集                          |
| **C/C++ Themes**                     | `ms-vscode.cpptools-themes`           | C/C++ 用カラーテーマ                    |
| **C#**                               | `ms-dotnettools.csharp`               | C# の IntelliSense・デバッグ            |
| **C# Dev Kit**                       | `ms-dotnettools.csdevkit`             | C# 開発用ツール（プロジェクト・テスト） |
| **GitHub Pull Requests**             | `GitHub.vscode-pull-request-github`   | PR の作成・レビュー                     |
| **GitHub Actions**                   | `GitHub.vscode-github-actions`        | GitHub Actions ワークフローの編集       |
| **GitLens**                          | `eamodio.gitlens`                     | Git の履歴・blame の表示                |
| **indent-rainbow**                   | `oderwat.indent-rainbow`              | インデントの色分け表示                  |
| **Japanese Language Pack**           | `MS-CEINTL.vscode-language-pack-ja`   | 日本語 UI                               |
| **Markdown All in One**              | `yzhang.markdown-all-in-one`          | Markdown の編集支援                     |
| **Markdown Preview Mermaid Support** | `bierner.markdown-mermaid`            | Markdown で Mermaid 図のプレビュー      |
| **PowerShell**                       | `ms-vscode.PowerShell`                | PowerShell の実行・デバッグ             |
| **EditorConfig for VS Code**         | `editorconfig.editorconfig`           | コーディング規約の自動適用              |

検索ボックスに拡張機能名または ID を入力して **インストール** をクリックします。

### 4. 言語別の追加設定

プロジェクトフォルダーを開いたあと、**Ctrl+Shift+P** でコマンドパレットを開き、以下で各言語の設定を行ってください。

#### C#（ソリューションの指定）

1. コマンドパレットで **C#: Pick solution to add to workspace** を実行する
2. 表示された `.sln` ファイルを選択する（複数ある場合はプロジェクトで使うソリューションを選ぶ）
3. ソリューションが読み込まれたら、IntelliSense やデバッグが利用可能になる。必要に応じて **C#: Restore project** でパッケージを復元する

#### C++ / CMake（CMake の設定）

1. コマンドパレットで **CMake: Select Configure Preset** を実行し、使用する構成（例: Windows、Debug/Release）を選択する
2. 続けて **CMake: Configure** を実行する（または **CMake: Build** で設定とビルドを実行）
3. 設定後、`compile_commands.json` が生成され、C/C++ 拡張機能が IntelliSense に利用する。キットを変えたい場合は **CMake: Select a Kit** でコンパイラを選択する

#### Python（インタープリターの選択）

1. コマンドパレットで **Python: Select Interpreter** を実行する
2. 一覧から使用する Python 環境（venv、conda、システム Python など）を選択する
3. 選択したインタープリターがステータスバーに表示され、実行・デバッグ時にその環境が使われる。新規に venv を作る場合は **Python: Create Environment** で作成してから **Python: Select Interpreter** で選ぶ

---

## Visual Studio 2022

.NET / C# / C++ を中心に開発する際に必要な統合開発環境です。

### 1. ダウンロード・インストール

1. [Visual Studio 2022 のダウンロードページ](https://visualstudio.microsoft.com/ja/downloads/) にアクセスする
2. **Visual Studio 2022** の **Community**（無料） / **Professional** / **Enterprise** のいずれかを選択してダウンロード
3. インストーラーを起動し、以下の **ワークロード** を選択する（プロジェクトで使用するものに合わせて調整）

   | ワークロード                   | 用途                   |
   | ------------------------------ | ---------------------- |
   | **.NET デスクトップ開発**      | C# / WPF               |
   | **C++ によるデスクトップ開発** | C++ ネイティブ / CMake |

4. 右側の **個別のコンポーネント** で、必要に応じて次を追加
   - **C++/CLI のサポート**（C++/CLI 開発時）

5. **インストール** を実行し、完了まで待つ

### 2. 初回起動時の設定

1. **Microsoft アカウントの設定**
   - 起動時に「サインイン」が表示されたら、**Microsoft アカウント**でサインインする（任意だが推奨）
   - サインインすると設定の同期・ライセンス確認・Azure 連携などが利用できる
   - 後から行う場合: 右上の人物アイコン → **アカウントの設定** からサインイン可能

2. **GitHub アカウントの設定**
   - **Git** で GitHub を使う場合は、**チームエクスプローラー** または **Git** メニューから **GitHub** に接続する
   - または **ツール** → **オプション** → **ソース管理** → **Git グローバル設定** でユーザー名・メールを設定したうえで、**クローン** 時に GitHub 認証を行う
   - 初回で GitHub に接続するとき、ブラウザまたは **Git Credential Manager** で GitHub にサインインする

### 3. プロジェクトを開く

- **ファイル** → **開く** → **プロジェクト/ソリューション** で `.sln` を開く
- または **ファイル** → **開く** → **フォルダー** でリポジトリのルートを開く（CMake / フォルダーベースの構成の場合）
