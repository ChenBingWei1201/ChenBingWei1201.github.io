export const education = (route) => {
  if (route === "/zh") {
    return [
      {
        time: "2026 - 現在",
        content: ["國立臺灣大學 電機工程學系 資訊安全碩士班"],
      },
      {
        time: "2022 - 2026",
        content: ["國立臺灣大學 電機工程學系 學士班"],
      },
    ];
  }
  return [
    {
      time: "2026 - Now",
      content: [
        "National Taiwan University M.S. Department of Electrical Engineering, Master Program of Cybersecurity.",
      ],
    },
    {
      time: "2022 - 2026",
      content: [
        "National Taiwan University B.S. Department of Electrical Engineering.",
      ],
    },
  ];
};
