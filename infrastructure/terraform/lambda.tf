locals {
  lambda_functions = {
    register = {
      handler = "register.handler"
      description = "User registration"
    }
    login = {
      handler = "login.handler"
      description = "User login"
    }
    list_quizzes = {
      handler = "list.handler"
      description = "List quizzes"
    }
    answer_quiz = {
      handler = "answer.handler"
      description = "Submit quiz answer"
    }
    get_progress = {
      handler = "get.handler"
      description = "Get user progress"
    }
    update_progress = {
      handler = "update.handler"
      description = "Update learning progress"
    }
  }
}

resource "aws_lambda_function" "api" {
  for_each = local.lambda_functions

  function_name = "${var.project_name}-${each.key}-${var.environment}"
  role          = aws_iam_role.lambda_execution.arn
  handler       = each.value.handler
  runtime       = "nodejs20.x"
  timeout       = 30
  memory_size   = 256

  # ビルド済みのコードをアップロード（実際にはビルドパイプラインで生成）
  filename         = "${path.module}/../../packages/backend/dist/${each.key}.zip"
  source_code_hash = fileexists("${path.module}/../../packages/backend/dist/${each.key}.zip") ? filebase64sha256("${path.module}/../../packages/backend/dist/${each.key}.zip") : null

  environment {
    variables = {
      DYNAMODB_TABLE_NAME = aws_dynamodb_table.main.name
      S3_BUCKET_NAME      = aws_s3_bucket.quiz_data.id
      JWT_SECRET          = var.jwt_secret
      AWS_REGION          = var.aws_region
      IS_LOCAL            = var.is_local ? "true" : "false"
      DYNAMODB_ENDPOINT   = var.is_local ? "http://host.docker.internal:4566" : ""
      S3_ENDPOINT         = var.is_local ? "http://host.docker.internal:4566" : ""
    }
  }

  tags = merge(
    local.common_tags,
    {
      Name        = "${var.project_name}-${each.key}-${var.environment}"
      Description = each.value.description
    }
  )

  lifecycle {
    ignore_changes = [filename, source_code_hash]
  }
}

resource "aws_cloudwatch_log_group" "lambda_logs" {
  for_each = local.lambda_functions

  name              = "/aws/lambda/${aws_lambda_function.api[each.key].function_name}"
  retention_in_days = var.environment == "production" ? 30 : 7

  tags = local.common_tags
}
