import {getRequestConfig} from 'next-intl/server';

import koMessages from '../messages/ko.json';
import mnMessages from '../messages/mn.json';

export default getRequestConfig(async ({requestLocale}) => {
  const locale = await requestLocale;
  const validLocale = locale === 'mn' || locale === 'ko' ? locale : 'ko';

  const messages = validLocale === 'mn' ? mnMessages : koMessages;

  return {
    locale: validLocale,
    messages
  };
});