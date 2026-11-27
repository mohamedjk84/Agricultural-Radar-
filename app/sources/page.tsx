export default function Page({searchParams}) {
  const q=searchParams?.q || '';
  const sources=[{title:'وزارة الزراعة العراقية',kind:'جهة رسمية',url:'https://www.iraqimagazine.com/category/agriculture/'},{title:'جامعة واسط — بوابة رسمية',kind:'جهة أكاديمية',url:'https://uowasit.edu.iq/'},{title:'الهيئة العامة للأرصاد والإنذار الجوي',kind:'طبيعة وأرصاد',url:'https://www.meteoseism.gov.iq/'}];
  return <main className="page"><h1>المكتبة والمصادر</h1>{q && <p>نتيجة الاستعلام التجريبي: <strong>{q}</strong></p>}<div className="list">{sources.map(s => <article className="item" key={s.title}><h2>{s.title}</h2><div className="meta">الفئة: {s.kind}</div><a className="source" href={s.url} target="_blank">فتح المصدر الخارجي ←</a></article>)}</div></main>;
}
