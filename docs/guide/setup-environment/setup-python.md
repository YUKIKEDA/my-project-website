---
sidebar_position: 6
sidebar_label: Python のインストール
---

# Python の環境構築手順

本プロジェクトで Python を使うスクリプト・ツール・ドキュメントビルドなどを実行する場合は、**Python** をインストールし、必要に応じて仮想環境（venv）を用意してください。

**uv** を推奨します（現在のデファクトスタンダード）。従来の **公式インストーラー + venv + pip** も利用できます。

| 方法                   | 特徴                                                                |
| ---------------------- | ------------------------------------------------------------------- |
| **uv**（推奨）         | 高速なパッケージマネージャー。Python のインストールも一元管理できる |
| **公式インストーラー** | 従来の方法。Python を直接インストールする                           |

---

## 前提条件

- Windows 10 / 11 を利用していること
- プロジェクトで要求される Python のバージョン（例: 3.11）を確認していること

---

## 方法 A: uv（推奨）

[uv](https://docs.astral.sh/uv/) は、Astral（Ruff の開発元）が提供する高速な Python パッケージ・プロジェクトマネージャーです。pip の 10〜100 倍速く、Python のインストールや仮想環境の作成も一元管理できます。

### A-1. uv のインストール

PowerShell で次を実行します。

```powershell
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
```

実行ポリシーでエラーになる場合は、[uv のインストールドキュメント](https://docs.astral.sh/uv/getting-started/installation/) を参照してください。WinGet や Scoop からもインストールできます。

インストール後、**新しい** ターミナルを開き、確認します。

```powershell
uv --version
```

### A-2. Python のインストール（uv 経由）

uv は Python を自動でダウンロード・管理できます。プロジェクトに必要なバージョンをインストールします。

```powershell
uv python install 3.11
```

（`3.11` はプロジェクトで要求されるバージョンに置き換えてください）

### A-3. 仮想環境の作成と依存関係のインストール

1. リポジトリのルート（またはプロジェクト用のディレクトリ）に移動する

   ```powershell
   cd D:\path\to\your\repo
   ```

2. 仮想環境を作成する

   ```powershell
   uv venv .venv
   ```

3. 仮想環境を有効化する

   ```powershell
   .\.venv\Scripts\Activate.ps1
   ```

4. `requirements.txt` がある場合、有効化した状態で次を実行する

   ```powershell
   uv pip install -r requirements.txt
   ```

   `pyproject.toml` がある場合は、仮想環境を有効化せずに次で同期できます。

   ```powershell
   uv sync
   ```

5. スクリプトを実行する場合は `uv run` も利用できます（仮想環境の有効化が不要）

   ```powershell
   uv run python your_script.py
   ```

VSCode では、[エディタの手順](./setup-editor.md) のとおり **Python: Select Interpreter** で `.venv` の Python を選択すると、この環境で実行・デバッグできます。

---

## 方法 B: 公式インストーラー + venv + pip

### B-1. Python のインストール

1. [Python のダウンロードページ](https://www.python.org/downloads/) にアクセスする
2. **Download Python 3.x.x** をクリックするか、**Windows** 用のインストーラー（64 ビット推奨）をダウンロードする
3. インストーラー（`python-3.x.x-amd64.exe`）を実行する
4. **「Add python.exe to PATH」** に必ずチェックを入れる（ターミナルから `python` コマンドを使うため）
5. **Install Now** をクリックする（または **Customize installation** でオプションを変更してからインストール）
6. インストール完了後、**新しい** ターミナルを開く

### B-2. インストールの確認

**新しい** ターミナル（PowerShell または コマンド プロンプト）を開き、次を実行します。

```powershell
python --version
```

例: `Python 3.12.1` のようにバージョンが表示されれば成功です。`python` が認識されない場合は `py --version`（Windows の Python ランチャー）も試してください。

パッケージ管理用の `pip` も確認します。

```powershell
pip --version
```

### B-3. 仮想環境（venv）の作成

プロジェクトごとに依存関係を分けたい場合は、リポジトリ内で venv を作成して利用します。

1. リポジトリのルート（またはプロジェクト用のディレクトリ）に移動する

   ```powershell
   cd D:\path\to\your\repo
   ```

2. 仮想環境を作成する

   ```powershell
   python -m venv .venv
   ```

3. 仮想環境を有効化する

   ```powershell
   .\.venv\Scripts\Activate.ps1
   ```

   （コマンド プロンプトの場合は `.venv\Scripts\activate.bat`）

4. 有効化中はプロンプトに `(.venv)` と表示され、`pip install` で入れたパッケージはこの環境内だけにインストールされます
5. プロジェクトに `requirements.txt` がある場合は、有効化した状態で次を実行する

   ```powershell
   pip install -r requirements.txt
   ```

VSCode では、[エディタの手順](./setup-editor.md) のとおり **Python: Select Interpreter** で `.venv` の Python を選択すると、この環境で実行・デバッグできます。

---

## プロキシの設定

社内ネットワークでプロキシ経由のアクセスが必要な場合は、環境変数を設定します。

```powershell
$env:HTTP_PROXY = "http://proxy.example.com:8080"
$env:HTTPS_PROXY = "http://proxy.example.com:8080"
```

- **pip**: 上記の環境変数、または `pip install --proxy http://proxy.example.com:8080 パッケージ名` で指定
- **uv**: 上記の環境変数（`ALL_PROXY` も利用可能）に従います

認証付きプロキシの場合は `http://ユーザー名:パスワード@proxy.example.com:8080` のように指定できます。パスワードに特殊文字が含まれる場合は URL エンコードしてください。

---

## プロジェクトで要求されるバージョン

リポジトリに `pyproject.toml` や `requirements.txt`、`.python-version` などがある場合は、そこに記載された Python のバージョンに合わせてインストールしてください。

- **方法 A（uv）**: `uv python install 3.11` のように uv で必要なバージョンを追加できます
- **方法 B（公式インストーラー）**: 複数バージョンが必要な場合は [pyenv for Windows](https://github.com/pyenv-win/pyenv-win) などを検討してください
