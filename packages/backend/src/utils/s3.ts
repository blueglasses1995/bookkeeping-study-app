import { S3Client } from '@aws-sdk/client-s3';
import { config } from '../config/index.js';

const clientConfig = {
  region: config.aws.region,
  ...(config.aws.s3.endpoint && {
    endpoint: config.aws.s3.endpoint,
    forcePathStyle: true, // LocalStack用
  }),
};

export const s3Client = new S3Client(clientConfig);

export const BUCKET_NAME = config.aws.s3.bucketName;
