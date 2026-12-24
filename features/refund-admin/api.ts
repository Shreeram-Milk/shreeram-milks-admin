import { apiRequest } from '@/lib/api-client'

export type RefundSource = { kind: 'adjustment' | 'wallet'; id: string }
export type RefundPart = { paymentId: string; merchantOrderId: string; amountPaise: number }
export type RefundAttempt = RefundPart & {
  id: string; merchantRefundId: string; status: 'created' | 'unknown' | 'pending' | 'completed' | 'failed'
  providerReference: string; errorCode: string
}
export type RefundBatch = {
  id: string; amountPaise: number; status: 'processing' | 'completed' | 'failed'; attempts: RefundAttempt[]
}
export type RefundReview = {
  plan: { customerName: string; customerContact: string; amountPaise: number; reason: string; parts: RefundPart[]; batch: RefundBatch | null }
  reviewToken: string | null; expiresAt: string
}
const pathOf = (source: RefundSource) => `/admin/refunds/${source.kind}/${encodeURIComponent(source.id)}`
/** Read-only on purpose: refunds are made by hand in PhonePe, so the admin has no call that sends or checks one there. */
export const refundAdminApi = {
  review: (source: RefundSource) => apiRequest<RefundReview>(`${pathOf(source)}/review`, { method: 'POST' }),
}
