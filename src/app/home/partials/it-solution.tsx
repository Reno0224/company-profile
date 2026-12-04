import { itSolutionData } from "@/constant/it-solution";

export const ItsolutionSection = () => {
  return (
    <section className="py-20">
      <div className="custom-container">
        <div className="text-center">
          <h2 className="text-display-sm lg:text-display-xl font-bold text-neutral-25">
            {itSolutionData.title}
          </h2>
          <p className="mt-3 font-medium text-text-sm lg:text-text-lg text-neutral-400">
            {itSolutionData.subtitle}
          </p>
        </div>

        <div className="mt-6 lg:mt-16 flex-center gap-5 flex-wrap lg:flex lg:gap-5">
          {itSolutionData.items.map((i) => (
            <div
              key={i.label}
              className="aspect-square rounded-full flex flex-col flex-center gap-2 border border-neutral-900"
              style={{ width: "clamp(10.75rem, 22.76vw, 17.19rem)" }}
            >
              <h3 className="text-primary-200 font-bold text-display-lg lg:text-display-2xl">
                {i.label}
              </h3>{" "}
              <p className="font-semibold text-text-sm lg:text-text-xl text-neutral-25">
                {i.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
