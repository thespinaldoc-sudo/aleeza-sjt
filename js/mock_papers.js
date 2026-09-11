// ===== MOCK PAPERS =====
// Combines the four mock_paper_*.js part-files into the SJT_MOCK_PAPERS array
// the app and progress.html read. Mock questions are a completely separate
// pool from SJT_QUESTIONS (the themed practice bank) — they are never pushed
// into it, and never appear in Smart Practice / theme drilling / seen-unseen
// tracking. Each paper is exactly 52 questions (30 RANKING + 22 MULTI_SELECT),
// matching the real exam's 52-question, 104-minute format.

const SJT_MOCK_PAPERS = [
  {
    id: "mock_1",
    title: "SJT Mock Paper 1",
    subtitle: "Realistic — foundation/intermediate",
    questions: MOCK1_PART_A.concat(MOCK1_PART_B)
  },
  {
    id: "mock_2",
    title: "SJT Mock Paper 2",
    subtitle: "Harder — intermediate/stretch",
    questions: MOCK2_PART_A.concat(MOCK2_PART_B)
  }
];
