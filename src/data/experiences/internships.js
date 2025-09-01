const internshipsEn = [
  {
    title: "NICT CREATE Research Intern",
    highlight: "",
    time: "Jul 2025 - Aug 2025",
    link: [
      {
        text: "report",
        url: "https://docs.google.com/presentation/d/1Wa2brO_GF_lTvKUcecpgL2mogohgId4A0E-Qi9kr8qw/edit?usp=sharing",
      },
    ],
    content: [
      "Conducted a gap analysis of six international trustworthy AI frameworks, guidelines, and ethics documents, focusing on common threats to AI systems. Developed recommendations for improvement and created drill-down matrices across AI modality × domain × threat, supported by real-world case studies.",
    ],
    tags: ["Trustworthy AI"],
  },
];

const internshipsZh = [
  {
    title: "NICT CREATE 研究實習生",
    highlight: "",
    time: "Jul 2025 - Aug 2025",
    link: [
      {
        text: "報告",
        url: "https://docs.google.com/presentation/d/1Wa2brO_GF_lTvKUcecpgL2mogohgId4A0E-Qi9kr8qw/edit?usp=sharing",
      },
    ],
    content: [
      "進行六個國際可信賴 AI 框架、指引與倫理文件的差距分析，聚焦於 AI 系統的常見威脅。提出改進建議，並建立涵蓋 AI 模態 × 領域 × 威脅的鑽研矩陣，輔以真實案例研究。",
    ],
    tags: ["Trustworthy AI"],
  },
];

export const internships = (route) => {
  if (route === "/zh") {
    return internshipsZh;
  } else {
    return internshipsEn;
  }
};
