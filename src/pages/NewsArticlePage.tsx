import { useParams } from 'react-router-dom';
import PageShell from '../components/PageShell';
import BackHeader from '../components/BackHeader';
import { newsItems } from '../data/mockData';

export default function NewsArticlePage() {
  const { id } = useParams<{ id: string }>();
  const article = newsItems.find((n) => n.id === id);

  if (!article) {
    return (
      <PageShell>
        <BackHeader title="Story Not Found" />
        <p className="px-4 text-[#9ca3af] text-sm">This story could not be found.</p>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <BackHeader title="Story" />

      <div className="px-4 mt-2">
        <div
          className="w-full aspect-[16/10] rounded-2xl overflow-hidden border border-[#2a2a2a]"
          style={{
            backgroundImage: `url(${article.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />

        <span className="inline-block mt-4 text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded-full bg-[#FFD400] text-black">
          {article.category}
        </span>

        <h1 className="text-white font-extrabold text-xl leading-snug mt-3">
          {article.headline}
        </h1>
        <p className="text-[#9ca3af] text-xs mt-2">
          {article.source} · {article.time}
        </p>

        <div className="flex flex-col gap-3 mt-5 pb-4">
          {article.body.map((para, i) => (
            <p key={i} className="text-gray-300 text-sm leading-relaxed">
              {para}
            </p>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
