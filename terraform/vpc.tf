resource "aws_vpc" "main" {
  cidr_block = "10.0.0.0/16"
  tags = {
    Name = "adm-vpc-first-project"
  }
}
data "aws_availability_zones" "available" {}

resource "aws_subnets" "new_subnet-1" {
    availability_zone = "us-eas"
} 