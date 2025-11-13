import type { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { QueryCommand } from '@aws-sdk/lib-dynamodb';
import { z } from 'zod';
import type { UserLogin } from '@bookkeeping/types';
import { dynamoDbClient, TABLE_NAME } from '../../utils/dynamodb.js';
import { comparePassword, generateTokens } from '../../utils/auth.js';
import { successResponse, errorResponse } from '../../utils/response.js';

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export async function handler(
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> {
  try {
    if (!event.body) {
      return errorResponse(
        {
          code: 'INVALID_REQUEST',
          message: 'Request body is required',
        },
        400
      );
    }

    const body = JSON.parse(event.body) as UserLogin;
    const validatedData = LoginSchema.parse(body);

    // DynamoDBからユーザーを検索（GSIを使用）
    const result = await dynamoDbClient.send(
      new QueryCommand({
        TableName: TABLE_NAME,
        IndexName: 'EmailIndex',
        KeyConditionExpression: 'email = :email',
        ExpressionAttributeValues: {
          ':email': validatedData.email,
        },
      })
    );

    if (!result.Items || result.Items.length === 0) {
      return errorResponse(
        {
          code: 'INVALID_CREDENTIALS',
          message: 'Invalid email or password',
        },
        401
      );
    }

    const user = result.Items[0];
    const isValidPassword = await comparePassword(
      validatedData.password,
      user.passwordHash
    );

    if (!isValidPassword) {
      return errorResponse(
        {
          code: 'INVALID_CREDENTIALS',
          message: 'Invalid email or password',
        },
        401
      );
    }

    const userId = user.PK.replace('USER#', '');
    const tokens = generateTokens({
      userId,
      email: user.email,
    });

    return successResponse({
      user: {
        id: userId,
        email: user.email,
        name: user.name,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
      tokens,
    });
  } catch (error) {
    console.error('Login error:', error);

    if (error instanceof z.ZodError) {
      return errorResponse(
        {
          code: 'VALIDATION_ERROR',
          message: 'Invalid input data',
          details: error.errors,
        },
        400
      );
    }

    return errorResponse(
      {
        code: 'LOGIN_FAILED',
        message: 'Failed to login',
      },
      500
    );
  }
}
