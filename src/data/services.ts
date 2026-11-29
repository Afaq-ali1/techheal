export type RepairService = {
  id: string;
  title: string;
  description: string;
  fromPrice: string;
  turnaround: string;
  icon: "smartphone" | "laptop" | "battery" | "bug" | "cpu";
};

/** Edit repair services here. */
export const repairServices: RepairService[] = [
  {
    id: "phone-screen",
    title: "Phone Screen Repair",
    description:
      "Cracked or unresponsive display? We fit original-quality screens for iPhone, Samsung, Pixel and more.",
    fromPrice: "from £45",
    turnaround: "Same day",
    icon: "smartphone",
  },
  {
    id: "laptop-pc",
    title: "Laptop & PC Repair",
    description:
      "Hinges, keyboards, charging ports, motherboard diagnostics and full hardware rebuilds.",
    fromPrice: "from £59",
    turnaround: "1-3 days",
    icon: "laptop",
  },
  {
    id: "battery",
    title: "Battery Replacement",
    description:
      "Genuine-grade cells fitted and health tested, so your device lasts a full day again.",
    fromPrice: "from £35",
    turnaround: "Under 1 hour",
    icon: "battery",
  },
  {
    id: "software",
    title: "Software Troubleshooting",
    description:
      "Virus removal, OS reinstalls, data recovery and account or boot issues resolved.",
    fromPrice: "from £29",
    turnaround: "Same day",
    icon: "bug",
  },
  {
    id: "upgrades",
    title: "Upgrades & Maintenance",
    description:
      "SSD and RAM upgrades, thermal repaste, deep cleaning and performance tuning.",
    fromPrice: "from £39",
    turnaround: "1-2 days",
    icon: "cpu",
  },
];
