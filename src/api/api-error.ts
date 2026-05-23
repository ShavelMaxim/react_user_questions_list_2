export interface BackendError {
  message: string; // Системный код ошибки, например: "question.collection.not_found"
  statusCode: number; // HTTP статус-код, например: 404, 400, 500
  description: string; // Понятное описание на английском: "Collection not found"
}
