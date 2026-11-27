export default function Page() {
  const items = [{name:'تربية الأبقار',note:'تغذية وصحة وسجلات تجريبية — التشخيص البيطري يحتاج مراجعة مختص',region:'واسط'}, {name:'تربية الأغنام والماعز',note:'إدارة الحظائر والماء والسجلات مع مراعاة إرشادات الصحة الحيوانية',region:'البدو والمناطق الزراعية'}];
  return <main className="page"><h1>الإرشاد الحيواني</h1><div className="list">{items.map(x => <article className="item" key={x.name}><h2>{x.name}</h2><p>{x.note}</p><div className="meta">النطاق: {x.region}</div><a className="source" href="/sources">عرض المصادر ←</a></article>)}</div></main>;
}
