---
sidebar_position: 5
sidebar_label: CMake のインストール
---

# CMake の環境構築手順

**CMake** は、C/C++ プロジェクトのビルドを生成・実行するためのビルドツールです。本プロジェクトで CMake を用いてビルドする場合は、以下の手順で環境を構築してください。

---

## 前提条件

- Windows 10 / 11 を利用していること
- C/C++ のビルド環境（Visual Studio の「C++ によるデスクトップ開発」または Build Tools for Visual Studio）がインストールされていること（CMake が Visual Studio のコンパイラを利用するため）

---

## 1. CMake のインストール

### 方法 A: 公式インストーラー（推奨）

1. [CMake のダウンロードページ](https://cmake.org/download/) にアクセスする
2. **Latest Release** の **Windows x64 Installer**（`cmake-x.xx.x-windows-x86_64.msi`）をダウンロードする
3. インストーラーを実行する
4. **「Add CMake to the system PATH for the current user」** にチェックを入れる（コマンドラインから `cmake` を使うため）
5. インストールを完了する

### 方法 B: Visual Studio のコンポーネント

- **Visual Studio 2022** をインストールする際、**個別のコンポーネント** で **C++ CMake ツール** にチェックを入れると、CMake および VSCode 連携用のスクリプトが利用可能になります。
- [エディタ/IDEのインストール](./setup-editor.md) で「C++ CMake ツール」を選んでいれば、Visual Studio 経由で CMake が使えます。スタンドアロンの `cmake` コマンドが必要な場合は **方法 A** を追加で行ってください。

---

## 2. インストールの確認

**新しい** ターミナル（PowerShell または コマンド プロンプト）を開き、次を実行します。

```powershell
cmake --version
```

例: `cmake version 3.28.1` のようにバージョンが表示されれば成功です。

---

## 3. プロジェクトでの使い方（概要）

1. リポジトリのルート（`CMakeLists.txt` があるディレクトリ）に移動する
2. ビルド用ディレクトリを作成し、その中で CMake を実行する

   ```powershell
   mkdir build
   cd build
   cmake ..
   cmake --build .
   ```

3. または VSCode で [エディタの手順](./setup-editor.md) のとおり **CMake: Select Configure Preset** → **CMake: Configure** を行い、エディタ経由でビルド・デバッグする

使用するコンパイラ（Visual Studio の MSVC など）は、CMake が自動で検出するか、**CMake: Select a Kit**（VSCode）や `-G` オプション（コマンドライン）で指定します。
