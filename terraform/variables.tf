variable "namespace" {
  description = "Kubernetes namespace"
  type        = string
  default     = "devops-app"
}

variable "image_name" {
  description = "Docker image name"
  type        = string
  default     = "devops-app"
}

variable "image_tag" {
  description = "Docker image tag"
  type        = string
  default     = "latest"
}