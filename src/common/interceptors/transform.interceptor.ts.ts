import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

// กำหนดหน้าตาของ Response ให้ชัดเจน
export interface Response<T> {
  success: boolean;
  message: string;
  data: T;
}

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<T, Response<T>> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<Response<T>> {
    return next.handle().pipe(
      map(data => ({
        success: true,
        message: 'Success',
        data: data !== undefined && data !== null ? data : [], // ป้องกันกรณีข้อมูลเป็น null ให้คืนค่า Array ว่างแทน
      })),
    );
  }
}