function StatCard({ statValue, statLabel }) {
  return (
    <div id="stat" className="flex flex-col items-center md:items-start">
      <p id="stat-val" className="tp3 text-white">
        {statValue}
      </p>
      <small id="stat-label" className="tp5 uppercase text-white opacity-60">
        {statLabel}
      </small>
    </div>
  );
}

function InformationCard() {
  const stats = [
    {
      id: 1,
      val: "10k+",
      label: "Companies",
    },
    {
      id: 2,
      val: "314",
      label: "Templates",
    },
    {
      id: 3,
      val: "12M+",
      label: "Queries",
    },
  ];
  return (
    <article id="info-card" className="bg-blue-950 flex flex-col gap-10 md:gap-18 px-8 py-6 md:px-20 md:py-16 text-center md:text-left lg:w-1/2">
      <div id="info-card__header" className="flex flex-col gap-6">
        <h1 id="info-card__heading" className="tp2 md:tp1 text-white ">
          Get <span className="text-purple-500">insights</span> that help your
          business grow.
        </h1>
        <p id="info-card__info" className="tp4 text-white opacity-75 ">
          Discover the benefits of data analytics and make better decisions
          regarding revenue, customer experience, and overall efficiency.
        </p>
      </div>
      <div id="info-card__stats" className="flex flex-col md:flex-row gap-16">
        {stats.map((stat) => {
          return (
            <StatCard
              key={stat.id}
              statValue={stat.val}
              statLabel={stat.label}
            />
          );
        })}
      </div>
    </article>
  );
}

export default InformationCard;
