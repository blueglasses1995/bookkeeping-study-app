#!/bin/bash

echo "Initializing LocalStack resources..."

# DynamoDB テーブルの作成
awslocal dynamodb create-table \
  --table-name bookkeeping-app-dev \
  --attribute-definitions \
    AttributeName=PK,AttributeType=S \
    AttributeName=SK,AttributeType=S \
    AttributeName=email,AttributeType=S \
  --key-schema \
    AttributeName=PK,KeyType=HASH \
    AttributeName=SK,KeyType=RANGE \
  --global-secondary-indexes \
    '[{
      "IndexName": "EmailIndex",
      "KeySchema": [{"AttributeName":"email","KeyType":"HASH"}],
      "Projection":{"ProjectionType":"ALL"}
    }]' \
  --billing-mode PAY_PER_REQUEST

echo "DynamoDB table created"

# S3 バケットの作成
awslocal s3 mb s3://bookkeeping-quiz-data-dev

echo "S3 bucket created"

# サンプル問題データのアップロード
cat > /tmp/sample-quizzes.json << 'EOF'
[
  {
    "id": "quiz-001",
    "title": "現金取引の基本",
    "difficulty": "beginner",
    "category": "現金",
    "question": "商品を1,000円で現金販売した場合の仕訳は？",
    "options": [
      {"id": "a", "text": "借方：現金 1,000 / 貸方：売上 1,000"},
      {"id": "b", "text": "借方：売上 1,000 / 貸方：現金 1,000"},
      {"id": "c", "text": "借方：商品 1,000 / 貸方：現金 1,000"},
      {"id": "d", "text": "借方：現金 1,000 / 貸方：仕入 1,000"}
    ],
    "correctAnswer": "a",
    "explanation": "現金での商品販売なので、現金（資産）が増加し、売上（収益）が発生します。資産の増加は借方、収益の発生は貸方に記入します。",
    "createdAt": "2025-01-01T00:00:00Z"
  }
]
EOF

awslocal s3 cp /tmp/sample-quizzes.json s3://bookkeeping-quiz-data-dev/quizzes/all.json

echo "Sample quiz data uploaded"

echo "LocalStack initialization complete!"
