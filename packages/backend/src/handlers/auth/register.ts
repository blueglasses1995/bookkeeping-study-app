import type { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { PutCommand } from '@aws-sdk/lib-dynamodb';
import { z } from 'zod';
import type { UserRegistration } from '@bookkeeping/types';
import { dynamoDbClient, TABLE_NAME } from '../../utils/dynamodb.js';
import { hashPassword, generateTokens } from '../../utils/auth.js';
import { successResponse, errorResponse } from '../../utils/response.js';

const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().min(1),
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

    const body = JSON.parse(event.body) as UserRegistration;
    const validatedData = RegisterSchema.parse(body);

    const userId = crypto.randomUUID();
    const passwordHash = await hashPassword(validatedData.password);
    const now = new Date().toISOString();

    await dynamoDbClient.send(
      new PutCommand({
        TableName: TABLE_NAME,
        Item: {
          PK: `USER#${userId}`,
          SK: 'PROFILE',
          email: validatedData.email,
          name: validatedData.name,
          passwordHash,
          createdAt: now,
          updatedAt: now,
        },
        ConditionExpression: 'attribute_not_exists(PK)',
      })
    );

    const tokens = generateTokens({
      userId,
      email: validatedData.email,
    });

    return successResponse(
      {
        user: {
          id: userId,
          email: validatedData.email,
          name: validatedData.name,
          createdAt: now,
          updatedAt: now,
        },
        tokens,
      },
      201
    );
  } catch (error) {
    console.error('Registration error:', error);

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
        code: 'REGISTRATION_FAILED',
        message: 'Failed to register user',
      },
      500
    );
  }
}
