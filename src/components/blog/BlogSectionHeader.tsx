import PageKicker from '../PageKicker';

export default function BlogSectionHeader({
  kicker,
  title,
  desc,
}: {
  kicker?: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="mb-8">
      {kicker ? (
        <div className="mb-3">
          <PageKicker>{kicker}</PageKicker>
        </div>
      ) : null}
      <h2 className="font-serif font-normal text-[26px] sm:text-[30px] md:text-[34px] leading-[1.2] tracking-[-0.02em] text-slate-900">
        {title}
      </h2>
      {desc ? (
        <p className="mt-4 text-slate-500 leading-[1.75] text-[15px] md:text-[16px]">{desc}</p>
      ) : null}
    </div>
  );
}
