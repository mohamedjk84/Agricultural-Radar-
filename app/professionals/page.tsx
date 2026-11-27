export default function Page() {
  const people=[{name:'دليل مهندس زراعي تجريبي',field:'محاصيل وتربة وري',place:'الكوت'}, {name:'دليل طبيب بيطري تجريبي',field:'صحة حيوانات التربية',place:'واسط'}];
  return <main className="page"><h1>دليل المهنيين</h1><p>هذا النموذج لا يحتوي حسابات حقيقية. الأرقام والملفات الحقيقية تُضاف بعد تحقق الهوية والموافقة.</p><div className="list">{people.map(p => <article className="item" key={p.name}><h2>{p.name}</h2><p>{p.field}</p><div className="meta">المحافظة: {p.place} • حالة التحقق: في انتظار التحضير</div></article>)}</div></main>;
}
