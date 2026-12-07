export function InsightArticleHero({locale}: {locale: string}) {
  const id = locale === 'id';

  return (
    <div
      role="img"
      aria-label={id ? 'Ringkasan percakapan publik tentang RUU Perampasan Aset' : 'Public conversation summary about the Asset Forfeiture Law'}
      className="relative isolate flex aspect-[1.65/1] items-end overflow-hidden rounded-[24px] bg-[#8f2028] p-5 text-white sm:aspect-[2.45/1] sm:rounded-[30px] sm:p-8"
      style={{backgroundImage: 'linear-gradient(rgba(255,255,255,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.055) 1px,transparent 1px),linear-gradient(115deg,#b3222a,#5b171d)', backgroundSize: '72px 72px,72px 72px,cover'}}
    >
      <span className="absolute left-5 top-5 rounded-lg bg-[#171517] px-3 py-2 text-xs font-semibold sm:left-8 sm:top-8">#RUUPerampasanAset</span>
      <div className="relative z-10 max-w-[58%] pb-1 sm:max-w-[62%]">
        <p className="text-xs font-medium text-white/65">{id ? 'Ringkasan percakapan publik' : 'Public conversation snapshot'}</p>
        <p className="mt-2 font-heading text-lg font-semibold leading-tight sm:text-2xl">{id ? 'Perhatian meningkat setelah pengesahan UU' : 'Attention rose after the law passed'}</p>
        <p className="mt-2 text-[10px] text-white/65 sm:text-xs">{id ? '13–20 Nov 2026 · Sumber: Binokular' : 'Nov 13–20, 2026 · Source: Binokular'}</p>
      </div>
      <div className="absolute bottom-5 right-5 z-10 w-[38%] rounded-2xl bg-white p-3 text-[#252326] shadow-xl sm:bottom-8 sm:right-8 sm:w-[28%] sm:p-5">
        <p className="text-[10px] text-[#888] sm:text-xs">{id ? 'Total penyebutan' : 'Total mentions'}</p>
        <strong className="mt-1 block font-heading text-2xl leading-none sm:text-4xl">18,240</strong>
        <p className="mt-2 text-[9px] font-semibold text-primary sm:text-xs">▲ 212% {id ? 'dari pekan lalu' : 'vs last week'}</p>
      </div>
    </div>
  );
}
