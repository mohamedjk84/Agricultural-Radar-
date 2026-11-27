export default function Page() {
  const jobs=[{title:'مراقب إنتاج زراعي',place:'قضاء الكوت',type:'فرصة تجريبية'}, {title:'فني تغذية ثروة حيوانية',place:'واسط',type:'تدريب تجريبي'}];
  return <main className="page"><h1>فرص العمل والتدريب</h1><div className="list">{jobs.map(j => <article className="item" key={j.title}><h2>{j.title}</h2><p>{j.type}</p><div className="meta">المكان: {j.place}</div></article>)}</div></main>;
}
