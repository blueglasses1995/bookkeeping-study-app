# 簿記3級学習アプリ

React Native (Expo) で開発された、簿記3級の学習をサポートするモバイルアプリケーションです。iOS/Android両対応。

バックエンドはAWS Lambda + API Gateway + DynamoDB + S3で構築され、Terraformでインフラを管理しています。ローカル開発にはLocalStackを使用します。

## 機能

### 1. ホーム画面
- アプリの概要と各機能へのナビゲーション
- 簿記3級についての説明
- アプリの特徴紹介

### 2. 学習画面
- 体系的な学習コンテンツ
- カテゴリー別のレッスン（基礎、仕訳など）
- 各レッスンの推定学習時間表示
- 詳細な解説付き

### 3. 問題集画面
- 12問以上の練習問題
- 難易度別（初級・中級・上級）の問題
- 選択式の問題形式
- 正誤判定と解説表示
- 学習記録（正解数、解答数、正答率）の表示

### 4. 進捗管理画面
- 学習統計の可視化
- カテゴリー別の学習状況
- 学習のヒント
- 簿記3級試験情報

## 学習コンテンツ

### レッスン（8レッスン）
1. 簿記とは何か
2. 簿記の5つの要素
3. 借方と貸方
4. 現金の取引
5. 預金の取引
6. 商品売買（三分法）
7. 掛け取引
8. 費用の取引

### 勘定科目
- 資産: 現金、普通預金、売掛金、商品、建物、備品、土地など
- 負債: 買掛金、借入金、前受金
- 純資産: 資本金
- 収益: 売上、受取手数料、受取利息
- 費用: 仕入、支払家賃、水道光熱費、給料、通信費、消耗品費、旅費交通費

## 技術スタック

### フロントエンド
- **React Native**: クロスプラットフォームモバイル開発
- **Expo**: React Native開発ツールチェーン
- **TypeScript**: 型安全な開発
- **React Navigation**: 画面遷移管理
  - Bottom Tabs Navigator
  - Native Stack Navigator
- **Expo Vector Icons**: アイコン表示

### バックエンド
- **Node.js** (TypeScript): サーバーサイドロジック
- **AWS Lambda**: サーバーレス関数
- **API Gateway** (HTTP API): RESTful API
- **DynamoDB**: NoSQLデータベース
- **S3**: 問題データストレージ
- **JWT**: 認証・認可

### インフラ
- **Terraform**: Infrastructure as Code
- **LocalStack**: ローカル開発環境
- **Docker**: コンテナ化

### 開発ツール
- **pnpm**: パッケージマネージャー（モノレポ対応）
- **Biome**: 高速なリンター・フォーマッター
- **lint-staged**: Gitコミット前のリント
- **Husky**: Gitフック管理

## セットアップ

### 前提条件
- **Node.js** v20以上
- **pnpm** v9以上
- **Docker** と **Docker Compose** (LocalStack用)
- **Terraform** v1.0以上
- **Expo Go** アプリ（実機テスト用）

### インストール

```bash
# pnpmのインストール（未インストールの場合）
npm install -g pnpm

# 依存パッケージのインストール
pnpm install
```

### ローカル開発環境のセットアップ

#### 1. 環境変数の設定

```bash
cp .env.example .env
# .envファイルを編集して必要な値を設定
```

#### 2. LocalStackの起動

```bash
# LocalStackを起動（バックグラウンド）
pnpm localstack:start

# 起動確認
docker ps
```

#### 3. Terraformでインフラを構築（LocalStack）

```bash
# Terraform設定ファイルをコピー
cd infrastructure/terraform
cp terraform.tfvars.example terraform.tfvars
# terraform.tfvarsを編集してis_local=trueに設定

# Terraformの初期化
pnpm tf:init

# インフラの構築
pnpm tf:apply
```

### 開発サーバーの起動

#### モバイルアプリ（フロントエンド）

```bash
# モバイルアプリを起動
pnpm mobile:start

# または、apps/mobileディレクトリで
cd apps/mobile
pnpm start
```

#### バックエンド（Lambda関数のローカル開発）

```bash
# バックエンドの開発サーバーを起動
pnpm backend:dev
```

### 実行方法

#### iOS シミュレータ
```bash
cd apps/mobile
pnpm ios
```
※ macOS が必要です

#### Android エミュレータ
```bash
cd apps/mobile
pnpm android
```

#### 実機での実行
1. スマートフォンに Expo Go アプリをインストール
2. 開発サーバー起動後に表示されるQRコードをスキャン
3. アプリが起動します

## プロジェクト構造

```
bookkeeping-study-app/           # モノレポルート
├── apps/
│   └── mobile/                  # React Nativeアプリ
│       ├── App.tsx              # エントリーポイント
│       ├── src/
│       │   ├── screens/         # 画面コンポーネント
│       │   ├── navigation/      # ナビゲーション
│       │   ├── data/            # ローカルデータ
│       │   ├── components/      # UIコンポーネント
│       │   └── utils/           # ユーティリティ
│       └── package.json
├── packages/
│   ├── types/                   # 共通型定義
│   │   ├── src/
│   │   │   └── index.ts         # API, DB型定義
│   │   └── package.json
│   └── backend/                 # Lambda関数
│       ├── src/
│       │   ├── handlers/        # Lambda関数ハンドラー
│       │   │   ├── auth/        # 認証関連
│       │   │   ├── quizzes/     # 問題関連
│       │   │   └── progress/    # 進捗管理
│       │   ├── middleware/      # 認証ミドルウェア
│       │   ├── utils/           # ユーティリティ
│       │   └── config/          # 設定
│       └── package.json
├── infrastructure/
│   ├── terraform/               # Terraformコード
│   │   ├── main.tf              # プロバイダー設定
│   │   ├── variables.tf         # 変数定義
│   │   ├── dynamodb.tf          # DynamoDBテーブル
│   │   ├── s3.tf                # S3バケット
│   │   ├── lambda.tf            # Lambda関数
│   │   ├── api_gateway.tf       # API Gateway
│   │   ├── iam.tf               # IAMロール・ポリシー
│   │   └── outputs.tf           # 出力値
│   └── localstack/
│       └── init.sh              # LocalStack初期化
├── docker-compose.yml           # LocalStack設定
├── pnpm-workspace.yaml          # pnpm workspace設定
├── biome.json                   # Biome設定
├── .lintstagedrc.json           # lint-staged設定
└── package.json                 # ルートpackage.json
```

## API エンドポイント

| エンドポイント | メソッド | 説明 | 認証 |
|--------------|---------|------|------|
| `/auth/register` | POST | ユーザー登録 | 不要 |
| `/auth/login` | POST | ログイン | 不要 |
| `/quizzes` | GET | 問題一覧取得 | 必要 |
| `/quizzes/answer` | POST | 解答送信 | 必要 |
| `/progress` | GET | 学習進捗取得 | 必要 |
| `/progress` | POST | 学習進捗更新 | 必要 |

## 開発コマンド

```bash
# リンター実行
pnpm lint

# フォーマット
pnpm format

# 型チェック
pnpm type-check

# LocalStack起動
pnpm localstack:start

# LocalStack停止
pnpm localstack:stop

# Terraform操作
pnpm tf:init
pnpm tf:plan
pnpm tf:apply
```

## 今後の拡張案

### 完了
- [x] JWT認証システム
- [x] DynamoDBによるデータ永続化
- [x] Terraformによるインフラ管理
- [x] LocalStackによるローカル開発環境

### 予定
- [ ] より多くのレッスンと問題の追加
- [ ] 仕訳問題の練習機能
- [ ] 模擬試験機能
- [ ] 学習リマインダー機能（プッシュ通知）
- [ ] ダークモード対応
- [ ] 財務諸表作成の学習コンテンツ
- [ ] 実績・バッジシステム
- [ ] ソーシャルログイン（Google, Apple）
- [ ] CI/CDパイプライン構築

## ライセンス

MIT

## 開発者

簿記3級学習アプリ開発チーム
