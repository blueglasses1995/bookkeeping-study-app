import type { APIGatewayProxyResult } from 'aws-lambda';
import type { ApiResponse, ApiError } from '@bookkeeping/types';

export function successResponse<T>(
  data: T,
  statusCode = 200
): APIGatewayProxyResult {
  const response: ApiResponse<T> = {
    success: true,
    data,
  };

  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Credentials': true,
    },
    body: JSON.stringify(response),
  };
}

export function errorResponse(
  error: ApiError,
  statusCode = 400
): APIGatewayProxyResult {
  const response: ApiResponse<never> = {
    success: false,
    error,
  };

  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Credentials': true,
    },
    body: JSON.stringify(response),
  };
}
