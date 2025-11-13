import type { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { QueryCommand } from '@aws-sdk/lib-dynamodb';
import { dynamoDbClient, TABLE_NAME } from '../../utils/dynamodb.js';
import { successResponse, errorResponse } from '../../utils/response.js';
import { authenticate } from '../../middleware/auth.js';

export async function handler(
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> {
  try {
    const user = authenticate(event);

    // ユーザーの学習進捗を取得
    const progressResult = await dynamoDbClient.send(
      new QueryCommand({
        TableName: TABLE_NAME,
        KeyConditionExpression: 'PK = :pk AND begins_with(SK, :sk)',
        ExpressionAttributeValues: {
          ':pk': `USER#${user.userId}`,
          ':sk': 'LESSON#',
        },
      })
    );

    // ユーザーの解答履歴を取得
    const answersResult = await dynamoDbClient.send(
      new QueryCommand({
        TableName: TABLE_NAME,
        KeyConditionExpression: 'PK = :pk AND begins_with(SK, :sk)',
        ExpressionAttributeValues: {
          ':pk': `USER#${user.userId}`,
          ':sk': 'ANSWER#',
        },
      })
    );

    const lessons = progressResult.Items || [];
    const answers = answersResult.Items || [];

    const totalQuizzes = answers.length;
    const correctAnswers = answers.filter((a) => a.isCorrect).length;
    const accuracy = totalQuizzes > 0 ? (correctAnswers / totalQuizzes) * 100 : 0;
    const completedLessons = lessons.filter((l) => l.completed).length;

    return successResponse({
      progress: lessons,
      stats: {
        userId: user.userId,
        totalQuizzes,
        correctAnswers,
        accuracy: Math.round(accuracy * 100) / 100,
        completedLessons,
        totalLessons: 8, // 固定値（将来的には動的に取得）
        lastActivity: answers[0]?.answeredAt || new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error('Get progress error:', error);

    return errorResponse(
      {
        code: 'FETCH_FAILED',
        message: 'Failed to fetch progress',
      },
      500
    );
  }
}
