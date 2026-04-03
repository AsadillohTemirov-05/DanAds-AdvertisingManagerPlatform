import { ValidationPipe, BadRequestException } from '@nestjs/common';
import { ValidationError } from 'class-validator';

export const globalValidationPipe = new ValidationPipe({
  whitelist: true,               // DTO da yo'q fieldlarni o'chirib tashlaydi
  forbidNonWhitelisted: true,    // Noma'lum field kelsa xato qaytaradi
  transform: true,               // string → number, string → boolean avtomatik
  transformOptions: {
    enableImplicitConversion: true,
  },
  exceptionFactory: (errors: ValidationError[]) => {
    const messages = flattenErrors(errors);
    return new BadRequestException(messages);
  },
});

function flattenErrors(
  errors: ValidationError[],
  parentField = '',
): string[] {
  const messages: string[] = [];

  for (const error of errors) {
    const field = parentField ? `${parentField}.${error.property}` : error.property;

    if (error.constraints) {
      messages.push(...Object.values(error.constraints).map((msg) => `${field}: ${msg}`));
    }

    if (error.children?.length) {
      messages.push(...flattenErrors(error.children, field));
    }
  }

  return messages;
}