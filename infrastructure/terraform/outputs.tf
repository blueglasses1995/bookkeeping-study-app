output "api_endpoint" {
  description = "API Gateway endpoint URL"
  value       = aws_apigatewayv2_stage.main.invoke_url
}

output "dynamodb_table_name" {
  description = "DynamoDB table name"
  value       = aws_dynamodb_table.main.name
}

output "s3_bucket_name" {
  description = "S3 bucket name"
  value       = aws_s3_bucket.quiz_data.id
}

output "lambda_function_names" {
  description = "Lambda function names"
  value = {
    for key, func in aws_lambda_function.api : key => func.function_name
  }
}
