import { defineMessages, translator } from '@/lib/i18n/core'

export const refundMessages = defineMessages({
  title: 'Refund this in PhonePe',
  description: 'Refunds cannot be sent from this admin, because PhonePe does not allow it on our account. Please refund by hand in the PhonePe Business dashboard.',
  loading: 'Loading the refund details…', detailsFailed: 'The refund details could not be loaded.', reason: 'Reason', original: 'PhonePe payment number',
  triedTitle: 'A refund was already tried for this item', triedBody: 'Check the number below in PhonePe first. If PhonePe shows it as completed or in progress, do not refund again.',
  reference: 'Refund number',
  step1: 'Open the PhonePe Business dashboard and sign in.', step2: 'Search for the payment number shown above.',
  step3: 'Check that it is not refunded already, then refund the exact amount.', step4: 'Note down the refund number PhonePe gives you.',
  staysHint: 'This item stays in the list after you refund in PhonePe. Do not refund it twice, and do not cancel it after refunding.',
  completed: 'Refund completed', completedHint: 'PhonePe confirmed this refund. Do not send it again.',
  openPhonePe: 'Open PhonePe Business', close: 'Close', cancelRequest: 'Cancel refund request',
}, {
  title: 'આ રિફંડ PhonePe માંથી કરો',
  description: 'આ એડમિનમાંથી રિફંડ મોકલી શકાતું નથી, કારણ કે PhonePe આપણા એકાઉન્ટમાં એની મંજૂરી આપતું નથી. PhonePe Business ડેશબોર્ડમાં જઈને જાતે રિફંડ કરો.',
  loading: 'રિફંડની વિગતો લાવી રહ્યા છીએ…', detailsFailed: 'રિફંડની વિગતો લાવી શકાઈ નહીં.', reason: 'કારણ', original: 'PhonePe પેમેન્ટ નંબર',
  triedTitle: 'આ માટે પહેલાં રિફંડનો પ્રયત્ન થયો છે', triedBody: 'પહેલાં નીચેનો નંબર PhonePe માં તપાસો. ત્યાં પૂર્ણ કે ચાલુ દેખાય તો ફરી રિફંડ કરશો નહીં.',
  reference: 'રિફંડ નંબર',
  step1: 'PhonePe Business ડેશબોર્ડ ખોલીને લૉગિન કરો.', step2: 'ઉપર બતાવેલો પેમેન્ટ નંબર શોધો.',
  step3: 'પહેલાં રિફંડ થયું નથી એ તપાસો, પછી બરાબર એટલી જ રકમ રિફંડ કરો.', step4: 'PhonePe જે રિફંડ નંબર આપે એ લખી રાખો.',
  staysHint: 'PhonePe માં રિફંડ કર્યા પછી પણ આ લાઇન યાદીમાં રહેશે. બીજી વાર રિફંડ કરશો નહીં, અને રિફંડ કર્યા પછી એને રદ કરશો નહીં.',
  completed: 'રિફંડ પૂર્ણ થયું', completedHint: 'PhonePe એ આ રિફંડની ખાતરી કરી છે. ફરી મોકલશો નહીં.',
  openPhonePe: 'PhonePe Business ખોલો', close: 'બંધ કરો', cancelRequest: 'રિફંડની વિનંતી રદ કરો',
})
export const t = translator(refundMessages)
