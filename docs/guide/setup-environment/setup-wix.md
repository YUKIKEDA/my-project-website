---
sidebar_position: 2
sidebar_label: WiX Toolset のインストール
---

# WiX Toolset の環境構築手順

**WiX Toolset** は、Windows インストーラー（MSI パッケージ）をビルドするためのツールセットです。本プロジェクトでインストーラーをビルドする場合は、以下の手順で環境を構築してください。

---

## 前提条件

- **Visual Studio 2022** がインストールされていること（Visual Studio 経由で導入する場合）
- または **.NET SDK** がインストールされていること（スタンドアロン・コマンドライン利用時）

---

## Visual Studio でインストール

Visual Studio を使っている場合は、拡張機能またはコンポーネントで WiX を追加します。

### WiX Toolset Visual Studio 拡張機能

1. Visual Studio を起動する
2. **拡張機能** → **拡張機能の管理** を開く
3. **オンライン** で「**WiX Toolset**」を検索する
4. **WiX Toolset Visual Studio 2022 Extension** を **ダウンロード** → インストール
5. インストール後、Visual Studio を再起動する

[Visual Studio Marketplace - WiX Toolset](https://marketplace.visualstudio.com/items?itemName=FireGiant.FireGiantHeatWaveDev17)

---

## インストールの確認

### Visual Studio の場合

- ソリューションエクスプローラーで **ソリューション** を右クリック → **追加** → **新しいプロジェクト**
- テンプレートで「**Setup Project (WiX)**」や「**WiX**」が表示されればインストール済みです
