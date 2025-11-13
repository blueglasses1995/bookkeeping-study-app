import type { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { PutCommand } from '@aws-sdk/lib-dynamodb';
import { z } from 'zod';
import { dynamoDbClient, TABLE_NAME } from '../../utils/dynamodb.js';
import { successResponse, errorResponse } from '../../utils/response.js';
import { authenticate } from '../../middleware/auth.js';

const AnswerSchema = z.object({
  quizId: z.string(),
  selectedAnswer: z.string(),
  isCorrect: z.boolean(),
});

export async function handler(
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> {
  try {
    // 認証チェック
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
    const validatedData = AnswerSchema.parse(body);

    const now = new Date().toISOString();
    const timestamp = Date.now();

    await dynamoDbClient.send(
      new PutCommand({
        TableName: TABLE_NAME,
        Item: {
          PK: `USER#${user.userId}`,
          SK: `ANSWER#${validatedData.quizId}#${timestamp}`,
          quizId: validatedData.quizId,
          selectedAnswer: validatedData.selectedAnswer,
          isCorrect: validatedData.isCorrect,
          answeredAt: now,
        },
      })
    );

    return successResponse(
      {
        quizId: validatedData.quizId,
        isCorrect: validatedData.isCorrect,
        answeredAt: now,
      },
      201
    );
  } catch (error) {
    console.error('Answer submission error:', error);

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
        code: 'SUBMISSION_FAILED',
        message: 'Failed to submit answer',
      },
      500
    );
  }
}
