'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { describeApiError } from '@/lib/api-errors'
import { formatINR } from '@/lib/money'
import { refundAdminApi, type RefundReview, type RefundSource } from './api'
import { t } from './messages'
import styles from './RefundDialog.module.css'

const PHONEPE_DASHBOARD_URL = 'https://business.phonepe.com/'

/**
 * PhonePe does not allow refunds from our server, so this window never sends one. It says so and shows what staff need to
 * refund by hand in PhonePe. The details are read-only; the message stays useful even when they cannot be loaded.
 */
export function ManualRefundDialog({ source, onClose, onCancelRequest }: { source: RefundSource; onClose: () => void; onCancelRequest?: () => void }) {
  const [review, setReview] = useState<RefundReview | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    refundAdminApi.review({ kind: source.kind, id: source.id }).then(
      result => { if (!cancelled) setReview(result) },
      failure => { if (!cancelled) setError(describeApiError(failure)) },
    )
    return () => { cancelled = true }
  }, [source.kind, source.id])

  const plan = review?.plan
  const attempts = plan?.batch?.attempts ?? []
  const completed = plan?.batch?.status === 'completed'
  // Parts are empty once a refund was tried from here, so the payment numbers then come from those tries.
  const payments = plan?.parts.length ? plan.parts : attempts

  return <Dialog open onOpenChange={open => { if (!open) onClose() }}>
    <DialogContent className="record-editor-dialog wallet-refund-dialog">
      <DialogHeader><DialogTitle>{t(completed ? 'completed' : 'title')}</DialogTitle>
        <DialogDescription>{t(completed ? 'completedHint' : 'description')}</DialogDescription></DialogHeader>
      <div className="record-editor-fields one-column">
        {!plan && !error && <p role="status">{t('loading')}</p>}
        {error && <p className="field-error" role="alert">{t('detailsFailed')} {error}</p>}
        {plan && <div className="wallet-send-amount"><span>{plan.customerName} · {plan.customerContact}</span><strong>{formatINR(plan.amountPaise)}</strong></div>}
        {plan?.reason && <p>{t('reason')}: {plan.reason}</p>}
        {!completed && attempts.length > 0 && <div className={styles.warning} role="alert">
          <strong>{t('triedTitle')}</strong><span>{t('triedBody')}</span>
          {attempts.map(attempt => <small key={attempt.id}>{t('reference')}: {attempt.providerReference || attempt.merchantRefundId}</small>)}
        </div>}
        {payments.length > 0 && <div>{payments.map((part, index) => <div className={styles.part} key={`${part.paymentId}-${index}`}><span>{t('original')}: {part.merchantOrderId}</span><strong>{formatINR(part.amountPaise)}</strong></div>)}</div>}
        {!completed && <ol className={styles.steps}><li>{t('step1')}</li><li>{t('step2')}</li><li>{t('step3')}</li><li>{t('step4')}</li></ol>}
        {!completed && <p className="product-hint">{t('staysHint')}</p>}
      </div>
      <DialogFooter className="dialog-actions">
        {onCancelRequest && plan && !plan.batch && <Button type="button" variant="outline" onClick={onCancelRequest}>{t('cancelRequest')}</Button>}
        <Button type="button" variant="outline" onClick={onClose}>{t('close')}</Button>
        {!completed && <Button asChild className="primary-button"><a href={PHONEPE_DASHBOARD_URL} target="_blank" rel="noopener noreferrer">{t('openPhonePe')}</a></Button>}
      </DialogFooter>
    </DialogContent>
  </Dialog>
}
