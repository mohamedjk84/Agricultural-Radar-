import Link from 'next/link';

const cards = [
  { href: '/crops', title: 'الإرشاد النباتي', text: 'محاصيل وأساليب زراعة ومشاكل موثقة', icon: '🌾' },
  { href: '/livestock', title: 'الإرشاد الحيواني', text: 'الثروة الحيوانية والتربية والوقاية', icon: '🐄' },
  { href: '/professionals', title: 'المهنيون', text: 'مهندسون وأطباء بيطريون للاستشارة', icon: '🧑‍🌾' },
  { href: '/jobs', title: 'فرص العمل', text: 'تدريب وتوظيف ومشاريع زراعية', icon: '💼' },
  { href: '/sources', title: 'المكتبة والمصادر', text: 'أخبار وبحوث وبراءات ومعلومات', icon: '📚' },
  { href: '/agents', title: 'الوكلاء الذكية', text: 'جمع ومراجعة وربط البيانات بإنسان مسؤول', icon: '🤖' }
];

export default function Home() {
  return (
    <main>
      <nav className="nav"><Link className="brand" href="/">🌱 رادار الزراعي</Link><div className="navlinks"><Link href="/crops">النباتي</Link><Link href="/livestock">الحيواني</Link><Link href="/professionals">المهنيون</Link><Link href="/jobs">الفرص</Link></div></nav>
      <section className="hero"><span className="eyebrow">إطلاق تجريبي — محافظة واسط</span><h1>كل ما يحتاجه الفلاح والمهني في مكان واحد</h1><p>معلومات زراعية موثوقة، وفرص عمل، وذكاء اصطناعي تخضع إجاباتها للمراجعة البشرية.</p><form className="search" action="/sources"><input name="q" placeholder="ابحث عن محصول، مرض، مصدر، أو فرصة"/><button>بحث</button></form></section>
      <section className="grid">{cards.map((card) => <Link className="card" href={card.href} key={card.href}><div className="icon">{card.icon}</div><h2>{card.title}</h2><p>{card.text}</p><span>استكشف ←</span></Link>)}</section>
      <section className="notice"><strong>تنبيه سلامة:</strong> لا تستبدل التشخيص النهائي من المهندس المختص أو الطبيب البيطري. يجب مراجعة المبيدات والأدوية والجدولة الزراعية لدى الجهات الرسمية.</section>
    </main>
  );
}
