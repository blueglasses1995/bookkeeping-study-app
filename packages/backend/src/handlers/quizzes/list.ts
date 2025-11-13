import type { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { GetObjectCommand } from '@aws-sdk/client-s3';
import type { Quiz } from '@bookkeeping/types';
import { s3Client, BUCKET_NAME } from '../../utils/s3.js';
import { successResponse, errorResponse } from '../../utils/response.js';
import { authenticate } from '../../middleware/auth.js';

export async function handler(
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> {
  try {
    // 認証チェック
    authenticate(event);

    // S3から問題データを取得
    const command = new GetObjectCommand({
      Bucket: BUCKET_NAME,
      Key: 'quizzes/all.json',
    });

    const response = await s3Client.send(command);
    const quizData = await response.Body?.transformToString();

    if (!quizData) {
      return errorResponse(
        {
          code: 'DATA_NOT_FOUND',
          message: 'Quiz data not found',
        },
        404
      );
    }

    const quizzes: Quiz[] = JSON.parse(quizData);

    // クエリパラメータでフィルタリング
    const difficulty = event.queryStringParameters?.difficulty;
    const category = event.queryStringParameters?.category;

    let filteredQuizzes = quizzes;

    if (difficulty) {
      filteredQuizzes = filteredQuizzes.filter((q) => q.difficulty === difficulty);
    }

    if (category) {
      filteredQuizzes = filteredQuizzes.filter((q) => q.category === category);
    }

    return successResponse({ quizzes: filteredQuizzes });
  } catch (error) {
    console.error('List quizzes error:', error);

    return errorResponse(
      {
        code: 'FETCH_FAILED',
        message: 'Failed to fetch quizzes',
      },
      500
    );
  }
}
