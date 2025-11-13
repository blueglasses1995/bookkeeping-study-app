import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { config } from '../config/index.js';

const clientConfig = {
  region: config.aws.region,
  ...(config.aws.dynamodb.endpoint && {
    endpoint: config.aws.dynamodb.endpoint,
  }),
};

const client = new DynamoDBClient(clientConfig);

export const dynamoDbClient = DynamoDBDocumentClient.from(client, {
  marshallOptions: {
    removeUndefinedValues: true,
    convertClassInstanceToMap: true,
  },
});

export const TABLE_NAME = config.aws.dynamodb.tableName;
