resource "aws_s3_bucket" "quiz_data" {
  bucket = "${var.project_name}-quiz-data-${var.environment}"

  tags = merge(
    local.common_tags,
    {
      Name = "${var.project_name}-quiz-data-${var.environment}"
    }
  )
}

resource "aws_s3_bucket_versioning" "quiz_data" {
  bucket = aws_s3_bucket.quiz_data.id

  versioning_configuration {
    status = "Enabled"
  }
}

resource "aws_s3_bucket_public_access_block" "quiz_data" {
  bucket = aws_s3_bucket.quiz_data.id

  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_server_side_encryption_configuration" "quiz_data" {
  bucket = aws_s3_bucket.quiz_data.id

  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}

# サンプルの問題データ
resource "aws_s3_object" "sample_quizzes" {
  bucket       = aws_s3_bucket.quiz_data.id
  key          = "quizzes/all.json"
  content      = jsonencode([])
  content_type = "application/json"

  tags = local.common_tags
}
