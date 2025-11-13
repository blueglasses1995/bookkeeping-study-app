resource "aws_apigatewayv2_api" "main" {
  name          = "${var.project_name}-api-${var.environment}"
  protocol_type = "HTTP"

  cors_configuration {
    allow_origins = var.environment == "production" ? ["https://yourdomain.com"] : ["*"]
    allow_methods = ["GET", "POST", "PUT", "DELETE", "OPTIONS"]
    allow_headers = ["Content-Type", "Authorization"]
    max_age       = 300
  }

  tags = local.common_tags
}

resource "aws_apigatewayv2_stage" "main" {
  api_id      = aws_apigatewayv2_api.main.id
  name        = var.environment
  auto_deploy = true

  access_log_settings {
    destination_arn = aws_cloudwatch_log_group.api_gateway.arn
    format = jsonencode({
      requestId      = "$context.requestId"
      ip             = "$context.identity.sourceIp"
      requestTime    = "$context.requestTime"
      httpMethod     = "$context.httpMethod"
      routeKey       = "$context.routeKey"
      status         = "$context.status"
      protocol       = "$context.protocol"
      responseLength = "$context.responseLength"
    })
  }

  tags = local.common_tags
}

resource "aws_cloudwatch_log_group" "api_gateway" {
  name              = "/aws/apigateway/${var.project_name}-${var.environment}"
  retention_in_days = var.environment == "production" ? 30 : 7

  tags = local.common_tags
}

# Lambda integrations
resource "aws_apigatewayv2_integration" "lambda" {
  for_each = local.lambda_functions

  api_id           = aws_apigatewayv2_api.main.id
  integration_type = "AWS_PROXY"

  integration_uri    = aws_lambda_function.api[each.key].invoke_arn
  integration_method = "POST"
}

resource "aws_lambda_permission" "api_gateway" {
  for_each = local.lambda_functions

  statement_id  = "AllowAPIGatewayInvoke"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.api[each.key].function_name
  principal     = "apigateway.amazonaws.com"

  source_arn = "${aws_apigatewayv2_api.main.execution_arn}/*/*"
}

# Routes
resource "aws_apigatewayv2_route" "register" {
  api_id    = aws_apigatewayv2_api.main.id
  route_key = "POST /auth/register"
  target    = "integrations/${aws_apigatewayv2_integration.lambda["register"].id}"
}

resource "aws_apigatewayv2_route" "login" {
  api_id    = aws_apigatewayv2_api.main.id
  route_key = "POST /auth/login"
  target    = "integrations/${aws_apigatewayv2_integration.lambda["login"].id}"
}

resource "aws_apigatewayv2_route" "list_quizzes" {
  api_id    = aws_apigatewayv2_api.main.id
  route_key = "GET /quizzes"
  target    = "integrations/${aws_apigatewayv2_integration.lambda["list_quizzes"].id}"
}

resource "aws_apigatewayv2_route" "answer_quiz" {
  api_id    = aws_apigatewayv2_api.main.id
  route_key = "POST /quizzes/answer"
  target    = "integrations/${aws_apigatewayv2_integration.lambda["answer_quiz"].id}"
}

resource "aws_apigatewayv2_route" "get_progress" {
  api_id    = aws_apigatewayv2_api.main.id
  route_key = "GET /progress"
  target    = "integrations/${aws_apigatewayv2_integration.lambda["get_progress"].id}"
}

resource "aws_apigatewayv2_route" "update_progress" {
  api_id    = aws_apigatewayv2_api.main.id
  route_key = "POST /progress"
  target    = "integrations/${aws_apigatewayv2_integration.lambda["update_progress"].id}"
}
