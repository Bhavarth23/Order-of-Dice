const SectionHeader = ({
  badge,
  title,
  description
}: {
  badge?: string;
  title: string;
  description: string;
}) => {
  return (
    <div className="mb-10 space-y-4">
      {badge && <span className="quest-banner">{badge}</span>}
      <h2 className="title flex flex-wrap items-center gap-3">
        <span className="token h-[12px] w-[12px] min-w-0 px-0 text-[8px]"> </span>
        {title}
      </h2>
      <p className="subtitle max-w-2xl">{description}</p>
      <div className="board-divider" />
    </div>
  );
};

export default SectionHeader;
