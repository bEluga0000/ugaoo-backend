import { Request, Response, NextFunction } from 'express'
import { getLogger } from '@/config/logger'


// ✅ LOGGER MIDDLEWARE - Using your Winston setup
export function loggerMiddleware(req: Request, res: Response, next: NextFunction) {
  const { method, url, ip, body, query } = req
  const startTime = Date.now()

  const logger = getLogger() 
  // ✅ Log incoming request
  logger.info('Incoming request', {
    method,
    url,
    ip,
    query: Object.keys(query).length > 0 ? query : undefined,
    body: body && Object.keys(body).length > 0 ? body : undefined,
  })

  // ✅ Capture original send
  const originalSend = res.send

  res.send = function (data: any) {
    const duration = Date.now() - startTime
    const statusCode = res.statusCode
    const contentType = res.get('content-type')

    // ✅ Log based on status code
    const logData = {
      method,
      url,
      ip,
      statusCode,
      duration: `${duration}ms`,
      contentType,
    }

    if (statusCode >= 500) {
      logger.error('Server error', logData)
    } else if (statusCode >= 400) {
      logger.warn('Client error', logData)
    } else {
      logger.info('Request completed', logData)
    }

    // ✅ Call original send
    return originalSend.call(this, data)
  }

  next()
}