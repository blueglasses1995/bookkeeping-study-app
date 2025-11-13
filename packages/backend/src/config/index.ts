export const config = {
  jwt: {
    secret: process.env.JWT_SECRET || 'dev-secret-key-change-in-production',
    accessTokenExpiry: '1h',
    refreshTokenExpiry: '7d',
  },
  aws: {
    region: process.env.AWS_REGION || 'ap-northeast-1',
    dynamodb: {
      tableName: process.env.DYNAMODB_TABLE_NAME || 'bookkeeping-app',
      endpoint: process.env.DYNAMODB_ENDPOINT, // LocalStack用
    },
    s3: {
      bucketName: process.env.S3_BUCKET_NAME || 'bookkeeping-quiz-data',
      endpoint: process.env.S3_ENDPOINT, // LocalStack用
    },
  },
  isLocal: process.env.IS_LOCAL === 'true',
};
