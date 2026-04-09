function StatusView({ title, message, action }) {
  return (
    <div className="glass-panel page-fade rounded-[32px] p-8 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-700">{title}</p>
      <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-600">{message}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}

export default StatusView;
