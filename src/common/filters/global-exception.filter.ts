import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

interface ErrorResponseBody {
  statusCode: number;
  error: string;
  message: string;
  details: string[];
  path: string;
  timestamp: string;
}

const ERROR_TITLES: Record<number, string> = {
  400: 'Bad Request',
  401: 'Unauthorized',
  403: 'Forbidden',
  404: 'Not Found',
  409: 'Conflict',
  500: 'Internal Server Error',
};

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    let error = ERROR_TITLES[500];
    let message = 'Internal Server Error';
    let details: string[] = [];

    if (exception instanceof HttpException) {
      statusCode = exception.getStatus();
      const res = exception.getResponse();

      if (typeof res === 'string') {
        message = res;
        error = ERROR_TITLES[statusCode] ?? 'Error';
      } else if (typeof res === 'object' && res !== null) {
        const resObj = res as Record<string, unknown>;
        error =
          typeof resObj.error === 'string' ? resObj.error : (ERROR_TITLES[statusCode] ?? 'Error');

        if (Array.isArray(resObj.message)) {
          message = 'Input data validation error';
          details = resObj.message.map((item) => String(item));
        } else if (typeof resObj.message === 'string') {
          message = resObj.message;
        }

        if (Array.isArray(resObj.details)) {
          details = [...details, ...resObj.details.map((item) => String(item))];
        }
      }
    }
    if (statusCode >= HttpStatus.INTERNAL_SERVER_ERROR) {
      this.logger.error(
        `Error ${statusCode} at path ${request.originalUrl || request.url}`,
        exception instanceof Error ? exception.stack : String(exception),
      );
      message = 'Internal Server Error';
      details = [];
    }
    const body: ErrorResponseBody = {
      statusCode,
      error,
      message,
      details,
      path: request.originalUrl || request.url,
      timestamp: new Date().toISOString(),
    };
    response.status(statusCode).json(body);
  }
}
