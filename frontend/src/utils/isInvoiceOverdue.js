import dayjs from 'dayjs';
import calculate from './calculate';

const excludedStatuses = ['draft', 'cancelled', 'refunded'];

export default function isInvoiceOverdue(invoice, today = dayjs()) {
  const { expiredDate, total, discount = 0, credit = 0, status } = invoice;

  if (!expiredDate || excludedStatuses.includes(status)) {
    return false;
  }

  const balance = calculate.sub(calculate.sub(total, discount), credit);
  return balance > 0 && dayjs(expiredDate).isBefore(today, 'day');
}