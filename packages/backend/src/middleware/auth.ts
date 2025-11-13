import type { APIGatewayProxyEvent } from 'aws-lambda';
import { extractTokenFromHeader, verifyToken } from '../utils/auth.js';
import type { JWTPayload } from '../utils/auth.js';

export interface AuthenticatedEvent extends APIGatewayProxyEvent {
  user: JWTPayload;
}

export function authenticate(event: APIGatewayProxyEvent): JWTPayload {
  const authHeader = event.headers.Authorization || event.headers.authorization;
  const token = extractTokenFromHeader(authHeader);
  return verifyToken(token);
}
