import type { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { PutCommand } from '@aws-sdk/lib-dynamodb';
import { z } from 'zod';
import { dynamoDbClient, TABLE_NAME } from '../../utils/dynamodb.js';
import { successResponse, errorResponse } from '../../utils/response.js';
import { authenticate } from '../../middleware/auth.js';

const ProgressSchema = z.object({
  lessonId: z.string(),
  completed: z.boolean(),
  progress: z.number().min(0).max(100),
});

export async function handler(
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> {
  try {
    const user = authenticate(event);

    if (!event.body) {
      return errorResponse(
        {
          code: 'INVALID_REQUEST',
          message: 'Request body is required',
        },
        400
      );
    }

    const body = JSON.parse(event.body);
    const validatedData = ProgressSchema.parse(body);

    const now = new Date().toISOString();

    await dynamoDbClient.send(
      new PutCommand({
        TableName: TABLE_NAME,
        Item: {
          PK: `USER#${user.userId}`,
          SK: `LESSON#${validatedData.lessonId}`,
          completed: validatedData.completed,
          ...(validatedData.completed && { completedAt: now }),
          progress: validatedData.progress,
        },
      })
    );

    return successResponse({
      lessonId: validatedData.lessonId,
      completed: validatedData.completed,
      progress: validatedData.progress,
    });
  } catch (error) {
    console.error('Update progress error:', error);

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
        code: 'UPDATE_FAILED',
        message: 'Failed to update progress',
      },
      500
    );
  }
}
