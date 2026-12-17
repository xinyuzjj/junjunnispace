import Link from "next/link";

/* ======================== 交易图分析 ======================== */

const CHART_ANALYSES = [
  {
    id: "breakout-ob",
    tag: "结构反转",
    title: "放量跌破支撑转阻力 · OB 反转结构",
    desc: "放量跌破支撑后，原支撑转为上方阻力；价格回测下方 OB 区域后打出反转结构。",
    image: "/trading/chart-01-breakout-ob.png",
  },
  {
    id: "sweep-double-bottom",
    tag: "双底反转",
    title: "前低扫流动性 · 双底反转",
    desc: "价格在前低点扫流动性，未形成实体跌破，随后收回并形成双底反转结构。",
    image: "/trading/chart-02-sweep-double-bottom.png",
  },
];

const QQ_GROUP = "607058950";

export default function ChartAnalysisPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-40 bg-white border-b-2 border-ink">
        <div className="max-w-[1120px] mx-auto px-4 md:px-6">
          <div className="flex flex-wrap md:flex-nowrap items-center justify-between gap-2 md:gap-6 py-3.5 md:py-0 md:min-h-[78px]">
            <Link href="/" className="flex items-center gap-2.5 font-black text-[18px] md:text-[23px] whitespace-nowrap">
              <span className="grid place-items-center w-[29px] h-[31px] md:w-[34px] md:h-[36px] rounded-lg bg-pine text-white border-2 border-ink shadow-hard-xs text-[17px] md:text-[21px]">
                峻
              </span>
              <span>峻峻尼分享</span>
            </Link>

            <nav className="flex items-center gap-1.5 md:gap-2.5 text-[11px] md:text-sm font-bold">
              <Link
                href="/game-resource"
                className="px-[7px] md:px-3 py-[7px] md:py-2 rounded-lg bg-pine-light text-pine-deep border-2 border-ink shadow-hard-xs whitespace-nowrap hover:bg-white transition-colors"
              >
                游戏库 ↗
              </Link>
              <Link
                href="/video"
                className="px-[7px] md:px-3 py-[7px] md:py-2 rounded-lg bg-pine-light text-pine-deep border-2 border-ink shadow-hard-xs whitespace-nowrap hover:bg-white transition-colors"
              >
                交易教学
              </Link>
              <span className="px-[7px] md:px-3 py-[7px] md:py-2 rounded-lg bg-pine text-white border-2 border-ink shadow-hard-xs whitespace-nowrap">
                交易图分析
              </span>
              <a
                href="https://github.com/xinyuzjj"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-block px-3 py-2 rounded-lg bg-white border-2 border-ink shadow-hard-xs whitespace-nowrap hover:bg-pine-light transition-colors"
              >
                GitHub ↗
              </a>
            </nav>
          </div>
        </div>
      </header>

      <section className="dot-grid border-b border-sage">
        <div className="max-w-[1120px] mx-auto px-4 md:px-6 py-8 md:py-11">
          <p className="font-mono text-[10px] md:text-xs font-semibold tracking-[1.5px] text-moss">
            TRADING CHART ANALYSIS · 交易图分析
          </p>
          <h1 className="mt-3.5 mb-3.5 text-[29px] md:text-[42px] leading-[1.2] font-black tracking-[-1px] md:tracking-[-1.5px]">
            交易图
            <span className="shadow-[inset_0_-0.35em_#B5D4B8]"> 实战分析</span>
          </h1>
          <p className="text-[13px] md:text-[15px] text-moss leading-[1.85] max-w-[640px]">
            用真实盘面图解结构：支撑阻力转换、OB 区域、流动性清扫与反转形态。点击图片可查看原图。
          </p>

          <div className="flex flex-wrap gap-2.5 mt-5">
            <span className="font-mono text-[11px] font-bold text-pine-deep bg-white border-2 border-ink rounded-lg shadow-hard-xs px-3 py-1.5">
              {CHART_ANALYSES.length} 张图解
            </span>
            <span className="font-mono text-[11px] font-bold text-pine-deep bg-pine-light border-2 border-ink rounded-lg shadow-hard-xs px-3 py-1.5">
              持续更新
            </span>
          </div>
        </div>
      </section>

      <main className="max-w-[1120px] mx-auto px-4 md:px-6 pt-8 md:pt-10 pb-14">
        {/* 分析图列表 */}
        <div className="space-y-8 md:space-y-10">
          {CHART_ANALYSES.map((c) => (
            <article
              key={c.id}
              className="bg-white border-2 border-ink rounded-[12px] shadow-hard-sm overflow-hidden"
            >
              <div className="px-4 md:px-5 py-4 border-b-2 border-ink">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="font-mono text-[10px] font-bold text-pine-deep bg-pine-light border border-sage rounded px-2 py-[3px]">
                    {c.tag}
                  </span>
                  <h2 className="text-[17px] md:text-[21px] font-black leading-[1.4]">{c.title}</h2>
                </div>
                <p className="text-[12.5px] md:text-[13px] text-moss leading-[1.75] mt-2">{c.desc}</p>
              </div>

              <a href={c.image} target="_blank" rel="noopener noreferrer" className="group block bg-ink">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.image}
                  alt={c.title}
                  className="block w-full h-auto max-h-[720px] object-contain mx-auto"
                />
              </a>

              <div className="px-4 md:px-5 py-3 flex items-center justify-between gap-3">
                <span className="text-[11px] text-moss">点击图片查看原图</span>
                <a
                  href={c.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[12px] font-extrabold text-pine-deep hover:underline"
                >
                  打开分析图 ↗
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* QQ 群 */}
        <div className="mt-10 rounded-[12px] bg-white border-2 border-ink shadow-hard-sm p-4 md:p-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] font-bold tracking-[1.5px] text-moss">COMMUNITY · 交易交流</p>
            <p className="text-[15px] md:text-[17px] font-black mt-1">交易交流 QQ 群</p>
            <p className="text-[12.5px] text-moss mt-1">对交易感兴趣可以进群一起交流学习。</p>
          </div>
          <span className="font-mono text-[19px] md:text-[23px] font-black text-pine-deep tracking-[1px]">
            {QQ_GROUP}
          </span>
        </div>
      </main>

      <footer className="border-t-2 border-ink bg-white">
        <div className="max-w-[1120px] mx-auto px-4 md:px-6 py-7 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[12px] text-moss">
            © 2026 峻峻尼分享 · 交易教学　|　交易交流 QQ 群{" "}
            <span className="font-mono font-bold text-pine-deep">607058950</span>
          </p>
          <div className="flex items-center gap-4">
            <Link href="/video" className="text-[12px] font-bold text-pine-deep hover:underline">
              交易教学视频
            </Link>
            <Link href="/" className="text-[12px] font-bold text-pine-deep hover:underline">
              ← 返回首页
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
