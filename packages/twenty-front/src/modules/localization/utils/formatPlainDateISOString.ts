import { format, type Locale } from 'date-fns';
import { Temporal } from 'temporal-polyfill';

export const formatPlainDateISOString = ({
  date,
  dateFormat,
  localeCatalog,
}: {
  date: string;
  dateFormat: string;
  localeCatalog?: Locale;
}) => {
  const plainDate = Temporal.PlainDate.from(date);
  const localDate = new Date(2000, plainDate.month - 1, plainDate.day);
  localDate.setFullYear(plainDate.year);

  return format(
    localDate,
    dateFormat,
    { locale: localeCatalog },
  );
};
