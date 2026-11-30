import type { TrackerData } from './types'

export const seedData: TrackerData = {
  profile: {
    internName: 'Abinesh R',
    organization: 'Stradegi Solutions',
    startDate: '2026-08-24',
    endDate: '2027-05-31',
    reportingPeriod: '1 September 2026 – 11 November 2026',
  },
  overview:
    'The internship commenced on 24 August 2026 and is scheduled to conclude on 31 May 2027. This report records the activities, learning progress, and practical exposure gained during the first three months. The formal reporting period begins on 1 September 2026; the initial joining period in August is recorded separately. The internship has focused on understanding an existing software application, its technical architecture and business workflows, working with application code, investigating defects, writing and understanding database queries, and contributing to issue fixes and enhancements.',
  monthly: [
    {
      id: 'm1',
      month: 'September 2026',
      title: 'Training and Project Allocation',
      activities: [
        'Completed a 10-day training period covering the initial concepts and processes required for the role.',
        'Participated in assessments conducted as part of the training period.',
        'Attended knowledge transfer (KT) sessions to understand the project background and working approach.',
        'Received project allocation and an introduction to the assigned application and team.',
      ],
      outcome:
        'Completed the initial training and assessment activities, gained introductory project knowledge, and was allocated to the project for further learning.',
    },
    {
      id: 'm2',
      month: 'October 2026',
      title: 'Project Understanding and Initial Issue Fixes',
      activities: [
        'Learned the project structure and the overall application flow.',
        'Received codebase access and began exploring the frontend, backend, and database-related components.',
        'Started investigating and fixing selected bugs, issues, and defects.',
        'Reviewed and gained an understanding of the client’s Business Requirements Document (BRD).',
        'Connected application behavior with the requirements and workflows described in the BRD.',
      ],
      outcome:
        'Developed a working understanding of the project and its application flow, started navigating the codebase, and gained initial hands-on experience in defect analysis and fixes.',
    },
    {
      id: 'm3',
      month: 'November 2026',
      title: 'Application-Level Work (progress as of 11 November)',
      activities: [
        'Working on application-related issues and investigating their causes.',
        'Writing, reviewing, and understanding database queries to support issue analysis and data validation.',
        'Working on fixes for identified issues and defects.',
        'Gaining exposure to application enhancements and understanding how changes affect existing functionality.',
        'Developing a deeper understanding of the application architecture and end-to-end application flow.',
      ],
      outcome:
        'Improved practical understanding of the application, database interactions, issue-resolution process, and the relationship between application architecture and business workflows.',
    },
  ],
  learning: [
    { id: 'l1', title: 'Application understanding', detail: 'Navigating an existing application and following its end-to-end workflow.' },
    { id: 'l2', title: 'Codebase exploration', detail: 'Understanding project structure and locating relevant frontend and backend code.' },
    { id: 'l3', title: 'Database skills', detail: 'Reading and working with SQL queries for investigation and data validation.' },
    { id: 'l4', title: 'Defect handling', detail: 'Understanding reported issues, identifying relevant areas of the application, and working on fixes.' },
    { id: 'l5', title: 'Requirements understanding', detail: 'Referring to the client BRD to understand expected application behavior.' },
    { id: 'l6', title: 'Architecture awareness', detail: 'Learning how application components and database operations interact.' },
  ],
  challenges:
    'One of the initial challenges was becoming familiar with an existing application and its large codebase. Understanding where a reported defect originated required tracing the application flow and reviewing related code and database queries. Working through these issues has helped build confidence in investigating application behavior, understanding requirements, and approaching fixes systematically.',
  leaves: [
    { id: 'lv1', month: 'August 2026', dates: '27, 28, 29', days: 3 },
    { id: 'lv2', month: 'October 2026', dates: '20, 21, 22, 23', days: 4 },
    { id: 'lv3', month: 'November 2026 (as of 11 Nov)', dates: '6, 9', days: 2 },
  ],
  leaveNote:
    'The August leave dates are listed separately because formal monthly progress tracking begins on 1 September 2026. November details are current only up to 11 November 2026.',
  progressSummary:
    'Across the first three months, the internship has progressed from structured training and project allocation to application understanding and practical issue-resolution work. The current focus is on investigating application issues, working with database queries, contributing to fixes and enhancements, and understanding the architecture behind the application.',
  goals: [
    'Continue improving understanding of the complete application architecture and end-to-end workflows.',
    'Build stronger skills in database query writing, analysis, and data validation.',
    'Become more confident in debugging and resolving application defects.',
    'Gain further exposure to application enhancements and their impact on related modules.',
    'Improve understanding of client requirements and translate them into technical implementation and testing activities.',
  ],
  conclusion:
    'The first three months have provided a foundation in project onboarding, application understanding, database work, and practical defect handling. The experience gained so far will support continued technical development and increased contribution to the project during the remaining internship period, through 31 May 2027.',
  logs: [
    { id: 'd1', date: '2026-11-17', tasks: 'Worked on the Master File functionality and the rehire unfit flow cycle.', people: 'Sowminathan, Akshaya, Avirik' },
    { id: 'd2', date: '2026-11-18', tasks: 'Enabled access for the subcontractor to enroll in courses.', people: 'Akshaya, Avirik' },
    { id: 'd3', date: '2026-11-19', tasks: 'Discussed the migration issue and go-live progress.', people: 'Iniyan, Suriya' },
    { id: 'd4', date: '2026-11-20', tasks: 'Discussed the project go-live and explored the application to understand the status codes.', people: 'Iniyan' },
    { id: 'd5', date: '2026-11-23', tasks: 'Discussed the Nginx config and fixed the bug in the rehire flow.', people: 'Iniyan, Avirik, Sowmi' },
    { id: 'd6', date: '2026-11-24', tasks: 'Discussed the enhancements.', people: 'Prince, Suriya' },
    { id: 'd7', date: '2026-11-25', tasks: 'Worked on the enhancements.', people: 'Akshaya, Suriya' },
    { id: 'd8', date: '2026-11-26', tasks: 'Worked on the enhancements.', people: 'Prince, Suriya, Akshaya, Avirik' },
    { id: 'd9', date: '2026-11-27', tasks: 'Improved the performance of the Employee Directory and changed the application logo.', people: 'Akshaya, Prince, Sowmi' },
    { id: 'd10', date: '2026-11-30', tasks: 'To be updated', people: 'To be updated' },
  ],
}
