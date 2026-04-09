import { hexColorRegex } from '#utils/constants';
import { Duration, Time } from '@sapphire/duration';

export const random = <T>(array: T[]) => array[Math.floor(Math.random() * array.length)];

export const resolveDuration = (str?: string | null): null | [number, Date] => {
  if (!str) return null;
  const duration = new Duration(str);
  if (Number.isNaN(duration) || duration.offset <= Time.Second * 10 || duration.offset >= Time.Day * 2000) return null;
  return [duration.offset, duration.fromNow];
};

export const hexToDecimal = (hexColor: string): number | null => {
  if (!hexColorRegex.test(hexColor)) return null;

  const hex = hexColor.replace(/^#/, '');
  return parseInt(hex, 16);
};
