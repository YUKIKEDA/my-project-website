---
sidebar_position: 3
sidebar_label: Git のインストール・設定
---

# Git の環境構築手順

本プロジェクトのソースコードは **Git** で管理されています。リポジトリのクローン・コミット・プッシュを行うには、Git をインストールし、初回設定を行ってください。

---

## 前提条件

- Windows 10 / 11 を利用していること
- プロジェクトのリポジトリ（GitHub / Azure DevOps / 社内 Git など）へのアクセス権があること

---

## 1. Git のインストール

1. [Git for Windows のダウンロードページ](https://git-scm.com/install/windows) にアクセスする
2. **64-bit Git for Windows Setup** をダウンロードする
3. インストーラーを実行し、基本的には既定のまま **Next** で進める
4. 次の項目は用途に応じて選択する
   - **PATH 環境変数**: 「**Git from the command line and also from 3rd-party software**」を推奨（ターミナルで `git` コマンドが使える）
   - **改行コード**: 「**Checkout Windows-style, commit Unix-style line endings**」を推奨（プロジェクト間で改行が揃いやすい）
5. インストールを完了する

### インストールの確認

ターミナル（PowerShell または コマンド プロンプト）を開き、次を実行してバージョンが表示されれば成功です。

```bash
git --version
```

例: `git version 2.43.0.windows.1`

---

## 2. 初回設定（必須）

Git を初めて使う場合は、**ユーザー名** と **メールアドレス** を設定します。これらはコミットの記録に使われます。

### グローバル設定（この PC の全リポジトリで共通）

```bash
git config --global user.name "あなたの名前"
git config --global user.email "your.email@example.com"
```

- `user.name`: コミット履歴に表示される名前（実名またはハンドル名）
- `user.email`: リモート（GitHub 等）のアカウントに紐づくメールアドレスを推奨

### 設定の確認

```bash
git config --global --list
```

`user.name` と `user.email` が表示されていれば問題ありません。

### リポジトリごとに変えたい場合

特定のプロジェクトだけ別の名前・メールを使う場合は、リポジトリのルートで `--global` を付けずに実行します。

```bash
cd D:\path\to\your\repo
git config user.name "別の名前"
git config user.email "other@example.com"
```

---

## 3. リモートへの接続方法

リモートリポジトリとやり取りする方法は主に **HTTPS** と **SSH** の 2 種類です。

### HTTPS（手軽に始める場合）

- clone 時に URL で `https://...` を指定する
- プッシュ・プル時に **ユーザー名** と **パスワード（または Personal Access Token）** の入力が求められることがあります
- GitHub ではパスワードの代わりに **Personal Access Token (PAT)** の利用が推奨されています

### SSH（よく使う場合・推奨）

- 鍵を登録しておくと、毎回パスワードを入力せずにプッシュ・プルできる
- 初回のみ SSH 鍵の生成とリモート（GitHub 等）への登録が必要

#### SSH 鍵の生成（1 回だけ）

```bash
ssh-keygen -t ed25519 -C "your.email@example.com"
```

- 保存場所の確認で **Enter** を押すと既定の `%USERPROFILE%\.ssh\id_ed25519` に保存されます
- パスフレーズを聞かれたら、任意で入力（空でも可）

#### 公開鍵をリモートに登録

1. 公開鍵の内容を表示する

   ```bash
   type %USERPROFILE%\.ssh\id_ed25519.pub
   ```

2. 表示された 1 行全体をコピーする
3. 使用するサービスで公開鍵を登録する
   - **GitHub**: 設定 → SSH and GPG keys → New SSH key → 貼り付け

#### 接続テスト（GitHub の例）

```bash
ssh -T git@github.com
```

初回は「Are you sure you want to continue connecting?」と出たら `yes` と入力し、成功メッセージが出れば設定完了です。

---

## 4. リポジトリの取得と基本操作

### クローン（初回）

```bash
# HTTPS の例
git clone https://github.com/your-org/your-repo.git

# SSH の例
git clone git@github.com:your-org/your-repo.git
```

クローン後、プロジェクトフォルダに移動して作業します。

```bash
cd your-repo
```

---

## 5. 推奨設定（任意）

- **既定のブランチ名**: 多くのプロジェクトで `main` が使われます。新規リポジトリ作成時の既定を `main` にしたい場合

  ```bash
  git config --global init.defaultBranch main
  ```

- **改行コード・空白の自動変換**: プロジェクトで `.gitattributes` を用意している場合は、その設定に従います。Git for Windows の「commit Unix-style line endings」を選んでいれば、多くの場合はそのままで問題ありません。
