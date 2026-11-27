export default function Page() {
  const items = [{name:'قمح',note:'محصول موسمي رئيسي — تفاصيل التكثيف تحتاج مراجعة مجلس الأحياء الزراعية',region:'أقضية واسط'}, {name:'رز',note:'موسم زراعة وري موروث في الحقول — راجع مصدر الموارد المائية قبل المواعيد',region:'مناطق مركزية'}, {name:'طماطة',note:'دليل محمي وحقلي تجريبي — لا يتضمن وصف مبيدات',region:'واسط'}];
  return <main className="page"><h1>الإرشاد النباتي</h1><div className="list">{items.map(x => <article className="item" key={x.name}><h2>{x.name}</h2><p>{x.note}</p><div className="meta">النطاق: {x.region}</div><a className="source" href="/sources">عرض المصادر ←</a></article>)}</div></main>;
}
