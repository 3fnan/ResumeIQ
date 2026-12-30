import { ResumeAnalysisResult } from '@/types';

// Invented example behind "See a sample report". Not a real person or a real analysis.
export const SAMPLE_REPORT: ResumeAnalysisResult = {
  ats_score: 68,
  ats_explanation:
    'Your experience fits the role and the layout is easy to scan. The score is held back by lines that describe duties instead of results, and by three skills in the posting that your resume does not mention.',
  strengths: [
    'Daily work in Excel and SAP, both named in the posting.',
    'Steady experience in one field, with clear job titles.',
  ],
  weaknesses: ['No numbers in your current role.', 'Several lines open with “Responsible for” or “Helped”.'],
  missing_keywords: ['SQL', 'Demand forecasting', 'Power BI', 'Lead time'],
  grammar_issues: ['Use past tense for your previous job.'],
  formatting_suggestions: ['Write dates one way: “Mar 2021”, not “03/21”.'],
  categorized_skills: [
    { name: 'Excel', category: 'Tools' },
    { name: 'SAP', category: 'Tools' },
    { name: 'Inventory control', category: 'Operations' },
    { name: 'Scheduling', category: 'Operations' },
    { name: 'Vendor management', category: 'Operations' },
    { name: 'Reporting', category: 'Operations' },
  ],
  job_match: {
    match_percentage: 61,
    missing_skills: ['SQL', 'Demand forecasting', 'Power BI'],
    recommended_skills: ['Safety stock planning', 'Supplier scorecards'],
    resume_improvements: [
      {
        original: 'Worked on weekly reports for the team.',
        improved: 'Built the weekly Excel stock report that [team] uses to plan reorders.',
        rationale: 'Names a tool in the posting and who relies on the work.',
      },
    ],
  },
  interview_prep: [
    {
      question: 'Tell me about a time a supplier let you down. What did you do?',
      type: 'behavioral',
      suggested_answer:
        'Pick one late or wrong delivery. Say what it put at risk, what you did in the first hour, and how it ended. Finish with what you changed so it would not happen again.',
      follow_up_question: 'Would you still use that supplier today?',
    },
    {
      question: 'How do you decide when to reorder an item?',
      type: 'technical',
      suggested_answer:
        'Explain how you weigh current stock, usual demand and delivery time. Then give one item you managed and the reorder point you used.',
      follow_up_question: 'What do you do when demand suddenly doubles?',
    },
    {
      question: 'How have you used Excel to find a stock problem?',
      type: 'technical',
      suggested_answer:
        'Describe the report, the formula or pivot table you used, what looked wrong, and what happened after you raised it.',
      follow_up_question: 'How would you do the same with ten times the data?',
    },
    {
      question: 'What do you use SAP for in a normal week?',
      type: 'technical',
      suggested_answer: 'Walk through two or three tasks in order, and say what each one feeds into.',
      follow_up_question: 'What would you change about how your team uses it?',
    },
    {
      question: 'The system count and the shelf count do not match. What now?',
      type: 'technical',
      suggested_answer:
        'Recount first, then check recent receipts, returns and picks. Explain when you would adjust the record and who you would tell.',
      follow_up_question: 'How would you stop it from recurring?',
    },
    {
      question: 'This role uses SQL. How would you get up to speed?',
      type: 'technical',
      suggested_answer:
        'Be honest about where you are. Name the first questions you would want to answer with it, and how you have picked up a tool before.',
      follow_up_question: 'Which report would you rebuild first?',
    },
    {
      question: 'Why do you want to move from coordination to analysis?',
      type: 'hr',
      suggested_answer: 'Point to the part of your current job that is already analysis, and say why you want more of it.',
      follow_up_question: 'What will you miss about your current role?',
    },
    {
      question: 'Tell me about a disagreement with a colleague.',
      type: 'behavioral',
      suggested_answer: 'Choose a work decision, not a personality clash. Give both views fairly, then how you settled it.',
      follow_up_question: 'What would they say about it?',
    },
    {
      question: 'How do you handle two urgent requests at once?',
      type: 'behavioral',
      suggested_answer: 'Show how you judge the cost of each delay, who you talk to, and give one real example.',
      follow_up_question: 'When did you get that call wrong?',
    },
    {
      question: 'What would you want to achieve in your first three months?',
      type: 'hr',
      suggested_answer: 'Learn the data and the people first, then name one report or process you would hope to improve.',
      follow_up_question: 'How would we know it worked?',
    },
  ],
  resume_improvements: [
    {
      original: 'Responsible for managing inventory across warehouses.',
      improved: 'Managed stock across [number] warehouses and [number] product lines.',
      rationale: 'Opens with what you did, and shows the size of the job.',
    },
    {
      original: 'Helped with vendor issues.',
      improved: 'Resolved delivery and invoice disputes with [number] vendors, usually within [number] days.',
      rationale: 'Says which issues, and how fast you settled them.',
    },
  ],
  cover_letter:
    'Dear hiring manager,\n\nI coordinate inventory across warehouses, and I would like to bring that experience to your Supply Chain Analyst role.\n\nIn my current job I work in Excel and SAP every week. I track stock, settle problems with vendors, and prepare the report our team uses to plan reorders. [Add one result you are proud of.]\n\nI would welcome the chance to talk about how I could help your team.\n\nKind regards,\nNadia Rahman',
  resume_summary:
    'Operations coordinator in Leeds with experience in inventory control, scheduling and vendor management, working in Excel and SAP.',
  improvement_tips: [
    { category: 'Numbers', description: 'Add at least one figure to every job: sites, items, vendors or time saved.' },
    { category: 'Order', description: 'Put the lines that match the posting first under each job.' },
  ],
};
