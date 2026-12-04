interface ItSolutionItems {
  label: string;
  description: string;
}

interface ItSolution {
  title: string;
  subtitle: string;
  items: ItSolutionItems[];
}

export const itSolutionData: ItSolution = {
  title: "End-to-End IT Solutions That Drive Results",
  subtitle:
    "From strategy to execution, we deliver solutions that grow your business.",
  items: [
    { label: "50+", description: "Projects Delivered" },
    { label: "5+", description: "Years of Experience" },
    { label: "10+", description: "Industry Awards Won" },
    { label: "100%", description: "Client Satisfaction Rate" },
  ],
};
