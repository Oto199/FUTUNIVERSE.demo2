export function formatDaysAgo(dateStr: string | undefined, lang: 'ka' | 'en'): string {
  if (!dateStr) return lang === 'ka' ? 'დღეს' : 'Today';

  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateStr.trim());
  let targetTime: number;

  if (isoMatch) {
    const year = Number(isoMatch[1]);
    const month = Number(isoMatch[2]) - 1;
    const day = Number(isoMatch[3]);
    targetTime = new Date(year, month, day).getTime();
  } else {
    const parsed = new Date(dateStr);
    if (Number.isNaN(parsed.getTime())) {
      return dateStr;
    }
    targetTime = new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate()).getTime();
  }

  const now = new Date();
  const todayTime = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const diffDays = Math.max(0, Math.round((todayTime - targetTime) / (1000 * 60 * 60 * 24)));

  if (diffDays === 0) {
    return lang === 'ka' ? 'დღეს' : 'Today';
  }
  if (diffDays === 1) {
    return lang === 'ka' ? '1 დღის წინ' : '1 day ago';
  }
  return lang === 'ka' ? `${diffDays} დღის წინ` : `${diffDays} days ago`;
}
