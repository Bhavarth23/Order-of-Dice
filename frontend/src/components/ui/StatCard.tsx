const StatCard = ({ value, label }: { value: string; label: string }) => {
  return (
    <div className="card text-center">
      <p className="font-display text-3xl text-emberSoft">{value}</p>
      <p className="mt-2 text-sm text-slate-300">{label}</p>
    </div>
  );
};

export default StatCard;
