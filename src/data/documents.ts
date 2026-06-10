export type Department = 'operations' | 'talent' | 'content' | 'chatting' | 'finance' | 'hiring';

export interface Document {
  id: string;
  title: string;
  department: Department;
  category: string;
  description: string;
  content: string;
  lastUpdated: string;
  version: string;
  tags: string[];
}

export const departmentMeta: Record<Department, { label: string; color: string; accent: string }> = {
  operations:  { label: 'Operations',         color: '#00d4ff', accent: 'text-cyan-400'   },
  talent:      { label: 'Talent Management',  color: '#a855f7', accent: 'text-purple-400' },
  content:     { label: 'Content Team',       color: '#10b981', accent: 'text-emerald-400'},
  chatting:    { label: 'Chatting',           color: '#f59e0b', accent: 'text-yellow-400' },
  finance:     { label: 'Finance',            color: '#34d399', accent: 'text-green-400'  },
  hiring:      { label: 'Hiring',             color: '#ef4444', accent: 'text-red-400'    },
};

export const documents: Document[] = [
  // ─── OPERATIONS ────────────────────────────────────────────────────────────
  {
    id: 'company-overview',
    title: 'Company Overview',
    department: 'operations',
    category: 'Fundamentals',
    description: 'Mission, vision, values, and the core identity of NeoNexus.',
    lastUpdated: '2025-11-01',
    version: '2.1',
    tags: ['mission', 'vision', 'values', 'culture'],
    content: `# Company Overview

## Who We Are

NeoNexus is a next-generation business operating system built for modern teams who move fast and think bigger. We exist at the intersection of strategy, technology, and human potential — helping organizations unlock their full operating capacity.

Founded on the belief that great businesses are built on great systems, we design tools, workflows, and frameworks that turn ambitious goals into daily actions.

## Mission

To empower every team to operate at their highest potential through clarity, structure, and intelligent automation.

## Vision

A world where every business — regardless of size — has access to enterprise-grade operating infrastructure.

## Core Values

**Clarity over complexity.** We strip away noise and surface what matters. Every system we build, every document we write, and every process we design is optimized for understanding.

**Speed with intention.** Fast execution without direction is chaos. We move quickly, but always with purpose and a clear end goal.

**Radical ownership.** Every team member owns their domain completely — the wins, the misses, and the lessons. Blame culture has no home here.

**Continuous iteration.** Version 1.0 is never the final answer. We ship, learn, and improve relentlessly. Perfection is the enemy of progress.

**Transparency by default.** Information flows freely. Teams have context. Decisions are documented. Trust is earned through openness.

## What We Do

NeoNexus provides its clients with:
- Modular business operating frameworks
- Department-specific playbooks and SOPs
- Talent acquisition and management systems
- Financial planning templates and dashboards
- Content and communication infrastructure

## Company Structure

NeoNexus operates across six core departments: Operations, Talent Management, Content Team, Chatting, Finance, and Hiring. Each department maintains its own asset library, KPIs, and team playbooks — all connected through this central Business OS.

## Our Commitment

We commit to building systems that actually get used. Documentation that's read. Processes that are followed. Tools that save time rather than consume it.`,
  },
  {
    id: 'org-chart',
    title: 'Organizational Chart',
    department: 'operations',
    category: 'Structure',
    description: 'Reporting lines, team structure, and leadership hierarchy.',
    lastUpdated: '2025-11-15',
    version: '1.4',
    tags: ['org-chart', 'structure', 'leadership', 'teams'],
    content: `# Organizational Chart

## Leadership Team

**Chief Executive Officer (CEO)**
- Oversees overall company direction, culture, and stakeholder relationships
- Reports to: Board of Directors

**Chief Operating Officer (COO)**
- Drives day-to-day operations, cross-departmental alignment, and execution
- Reports to: CEO

**Chief Financial Officer (CFO)**
- Manages financial planning, reporting, compliance, and investor relations
- Reports to: CEO

## Department Heads

**VP of Operations**
- Responsible for process design, tooling, and operational efficiency
- Direct reports: Operations Managers (×2), Systems Analyst

**VP of Talent**
- Leads all people functions including hiring, culture, and performance
- Direct reports: HR Manager, Recruiter (×2), L&D Specialist

**VP of Content**
- Owns brand voice, editorial calendar, and creative output
- Direct reports: Content Manager, Designers (×2), Video Producer

**VP of Finance**
- Manages budgeting, forecasting, and financial operations
- Direct reports: Finance Manager, Accountant, Financial Analyst

## Reporting Structure

All department VPs report directly to the COO. The COO collaborates with the CEO on strategic initiatives. The CFO has a dotted-line relationship to the COO for operational financial matters.

## Team Composition (Current)

| Department        | Headcount | Open Roles |
|-------------------|-----------|------------|
| Operations        | 5         | 1          |
| Talent Management | 4         | 0          |
| Content Team      | 6         | 2          |
| Chatting          | 3         | 1          |
| Finance           | 4         | 0          |
| Hiring            | 2         | 1          |

## Cross-Functional Teams

**Product Sprint Team** — Operations + Content + Engineering
**Growth Task Force** — Marketing + Finance + Hiring
**Culture Committee** — Talent + Representatives from all departments

## Updates

The org chart is reviewed quarterly and updated after any significant structural change. All updates must be approved by the COO and communicated company-wide within 48 hours of finalization.`,
  },
  {
    id: 'standard-operating-procedures',
    title: 'Standard Operating Procedures',
    department: 'operations',
    category: 'Processes',
    description: 'Master SOP framework covering how work gets done at NeoNexus.',
    lastUpdated: '2025-10-20',
    version: '3.0',
    tags: ['SOP', 'process', 'operations', 'workflow'],
    content: `# Standard Operating Procedures

## Purpose

This document defines the standard operating procedure (SOP) framework used across NeoNexus. SOPs ensure consistency, quality, and accountability in all operational activities.

## SOP Structure

Every SOP at NeoNexus follows this template:

**1. Title and Version** — Clear name, current version number, and effective date.
**2. Purpose** — One-sentence description of what this SOP accomplishes.
**3. Scope** — Who this SOP applies to and when it is triggered.
**4. Procedure** — Numbered, sequential steps to complete the task.
**5. Responsible Parties** — Who owns each step.
**6. Quality Checks** — How we verify the output meets standards.
**7. Review Schedule** — When and by whom this SOP will be reviewed.

## Core Operating Procedures

### Onboarding a New Client
1. Send welcome packet within 24 hours of contract signing
2. Schedule kick-off call within 72 hours
3. Create client workspace in project management tool
4. Assign dedicated account manager
5. Complete needs assessment by end of week 1

### Launching a New Project
1. Define scope and deliverables in writing
2. Assign project lead and team
3. Create project timeline with milestones
4. Set up communication channel
5. Schedule weekly check-ins
6. Document go/no-go criteria

### Handling Escalations
1. Acknowledge issue within 1 business hour
2. Notify department head within 2 hours
3. Draft resolution plan within 4 hours
4. Communicate plan to stakeholders by EOD
5. Resolve within agreed timeline
6. Conduct retrospective within 1 week

## SOP Maintenance

All SOPs are reviewed on a 90-day cycle. Any team member can flag an SOP for revision by submitting a change request to their department head. Changes require sign-off from the COO before taking effect.

## Compliance

Adherence to SOPs is tracked in quarterly operational reviews. Consistent deviation without documented reason is addressed in performance reviews.`,
  },
  {
    id: 'meeting-protocols',
    title: 'Meeting Protocols & Etiquette',
    department: 'operations',
    category: 'Communication',
    description: 'Rules and best practices for productive, respectful meetings.',
    lastUpdated: '2025-09-10',
    version: '1.2',
    tags: ['meetings', 'communication', 'etiquette', 'productivity'],
    content: `# Meeting Protocols & Etiquette

## Philosophy

Meetings are expensive. Every hour in a meeting is an hour not spent executing. At NeoNexus, we treat meeting time as a scarce resource — used only when synchronous communication is genuinely the most effective option.

## Meeting Types

**Standing Meetings** — Recurring, time-boxed syncs (daily standups, weekly team reviews).
**Decision Meetings** — Convened to make a specific decision. Must have a clear resolution before ending.
**Working Sessions** — Collaborative deep-work blocks for complex problems.
**1:1s** — Manager-direct report relationship meetings (weekly, 30 min minimum).

## Before the Meeting

- Every meeting requires a written agenda shared at least 2 hours in advance
- Include purpose, expected outcome, and required decisions
- Mark attendees as Required or Optional
- Share any pre-read materials with the agenda
- If you can't achieve the meeting's purpose with an agenda, cancel it

## During the Meeting

- Start on time, every time. Latecomers catch up from notes.
- Designate a note-taker at the start
- Designate a timekeeper for meetings over 30 minutes
- Stay on agenda. Use a "parking lot" for off-topic items
- Make decisions explicit. Don't leave with ambiguity.
- End 5 minutes early — never run over

## After the Meeting

- Notes and action items distributed within 1 hour
- Every action item has an owner and a due date
- No action item without a deadline
- Follow up in async channels if decisions need refinement

## Meeting-Free Guidelines

- Tuesday afternoons are meeting-free focus blocks (company-wide)
- No meetings before 9:00 AM or after 5:00 PM local time without prior agreement
- Deep work blocks on calendars must be respected by all team members

## When to Cancel

If a meeting lacks: a clear agenda, the right decision-makers, or a defined outcome — cancel and replace with an async update.`,
  },
  {
    id: 'communication-guidelines',
    title: 'Internal Communication Guidelines',
    department: 'operations',
    category: 'Communication',
    description: 'Standards for internal channels, tone, response times, and documentation.',
    lastUpdated: '2025-10-05',
    version: '2.0',
    tags: ['communication', 'slack', 'email', 'async'],
    content: `# Internal Communication Guidelines

## Principles

Clear communication is the foundation of effective operations. These guidelines define how we communicate internally to reduce confusion, minimize noise, and keep information flowing efficiently.

## Channel Usage

**Instant Messaging (Slack/Teams)**
- Use for: quick questions, real-time collaboration, social interaction
- Not for: formal decisions, complex discussions, permanent records
- Respond within 2 business hours during work hours
- Use threads to keep conversations organized
- Mark messages that require action with the appropriate emoji flag

**Email**
- Use for: formal communications, external-facing messages, documentation that needs a paper trail
- Subject lines should clearly state the purpose and any action required
- Expected response time: 24 business hours
- CC sparingly — only people who genuinely need to be informed

**Project Management Tool**
- All task assignments, deadlines, and project updates live here
- Status updates posted at least weekly on all active tasks
- Comments on tasks preferred over side conversations about that task

**Video Calls**
- Reserved for nuanced conversations, relationship building, and complex decisions
- Always record with permission when the content should be preserved

## Tone Standards

**Professional but human.** We write like intelligent adults talking to intelligent adults. No corporate speak. No excessive formality. Be direct, clear, and respectful.

**Async-first mindset.** Default to async communication. Real-time interruptions should be the exception, not the rule.

**Assume positive intent.** Text lacks tone. When in doubt, assume the best.

## Documentation Rule

If a decision is made verbally or in chat, it must be documented in the relevant project/task within 24 hours. Undocumented decisions don't exist.

## Escalation Path

Urgent issue → Direct message → Phone call → Email with URGENT in subject → Manager escalation`,
  },
  {
    id: 'project-management-framework',
    title: 'Project Management Framework',
    department: 'operations',
    category: 'Processes',
    description: 'How we plan, execute, and close projects across the organization.',
    lastUpdated: '2025-11-01',
    version: '1.5',
    tags: ['project-management', 'planning', 'execution', 'sprints'],
    content: `# Project Management Framework

## Overview

NeoNexus uses a hybrid project management approach combining agile sprints for product and content work with traditional milestone-based planning for operational and financial projects.

## Project Lifecycle

### Phase 1: Initiation
- Define business objective and success metrics
- Identify stakeholders and assign project lead
- Conduct feasibility assessment
- Obtain executive sign-off for projects over 40 hours

### Phase 2: Planning
- Break scope into milestones and tasks
- Estimate effort and assign owners
- Define timeline with buffer (add 20% to all estimates)
- Identify risks and mitigation strategies
- Create project workspace in PM tool

### Phase 3: Execution
- Weekly status updates in PM tool
- Bi-weekly stakeholder check-ins
- Change requests processed within 48 hours
- Scope creep tracked and escalated immediately
- Risks reviewed at every check-in

### Phase 4: Monitoring
- Track against milestones, not just tasks
- Velocity measured weekly for sprint-based projects
- Budget burn rate reviewed bi-weekly
- Red/Yellow/Green status reported to sponsors weekly

### Phase 5: Closure
- Final deliverable sign-off from stakeholders
- Lessons learned documentation (required)
- Archive all project assets
- Celebrate wins with the team

## Sprint Structure (Agile Projects)

- Sprint length: 2 weeks
- Sprint planning: Monday morning, 2 hours max
- Daily standup: 15 minutes, async preferred
- Sprint review: Final Friday, demo to stakeholders
- Retrospective: Final Friday, team-only, 45 minutes

## Priority Framework

**P0** — Critical, blocks everything else. Address immediately.
**P1** — High priority. Complete this sprint.
**P2** — Normal priority. Complete this quarter.
**P3** — Low priority. Backlog for future consideration.`,
  },
  {
    id: 'quality-assurance-standards',
    title: 'Quality Assurance Standards',
    department: 'operations',
    category: 'Quality',
    description: 'Quality standards, review processes, and acceptance criteria.',
    lastUpdated: '2025-09-25',
    version: '1.3',
    tags: ['quality', 'QA', 'standards', 'review'],
    content: `# Quality Assurance Standards

## Purpose

Quality is not a department — it's a mindset. These standards define what "good" looks like at NeoNexus and establish the review processes that protect our output quality across all teams.

## Quality Pillars

**Accuracy** — Information is correct, verified, and current.
**Clarity** — Output is understandable to its intended audience.
**Completeness** — Nothing essential is missing.
**Consistency** — Output aligns with our brand, style, and process standards.
**Timeliness** — Delivered when promised, not when convenient.

## Review Process

### Peer Review
All significant deliverables require peer review before delivery. The reviewer should not be the creator. Peer review checklist:
- [ ] Factual accuracy verified
- [ ] Spelling and grammar checked
- [ ] Formatting consistent with standards
- [ ] All required sections present
- [ ] Action items or next steps clearly stated

### Manager Review
Required for: client-facing deliverables, policy documents, financial reports, public-facing content. Manager review focuses on strategic alignment and stakeholder readiness.

### Quality Gates

| Deliverable Type    | Required Reviews        | Approval Authority |
|--------------------|-------------------------|--------------------|
| Internal Docs       | Peer review             | Team Lead          |
| Client Deliverables | Peer + Manager          | VP                 |
| Public Content      | Peer + Manager + Brand  | VP + CEO           |
| Financial Reports   | Peer + Finance Manager  | CFO                |

## Rejection and Rework

Work that doesn't meet quality standards is returned with specific, actionable feedback. The rework cycle is:
1. Feedback provided in writing
2. Creator revises within agreed timeframe
3. Re-review against original feedback
4. Escalate if second review fails

## Continuous Improvement

Quality metrics are tracked monthly: rejection rates, rework cycles, time-to-approval. Teams with persistent quality issues receive targeted coaching.`,
  },
  {
    id: 'business-continuity-plan',
    title: 'Business Continuity Plan',
    department: 'operations',
    category: 'Risk Management',
    description: 'Protocols for maintaining operations during disruptions or crises.',
    lastUpdated: '2025-08-15',
    version: '1.1',
    tags: ['BCP', 'continuity', 'risk', 'disaster-recovery'],
    content: `# Business Continuity Plan

## Purpose

This plan ensures NeoNexus can maintain critical business operations during disruptions — whether technical, environmental, or organizational.

## Risk Categories

**Technology Failures** — System outages, data loss, security breaches.
**Personnel Disruptions** — Key person unavailability, sudden departures, health crises.
**External Events** — Natural disasters, regulatory changes, market disruptions.
**Financial Disruptions** — Cash flow crises, major client loss, economic downturns.

## Critical Functions

Functions that must continue during any disruption:
1. Client communications and support
2. Payroll and financial obligations
3. Core service delivery
4. Data security and access management
5. Leadership decision-making

## Response Tiers

**Tier 1 — Minor Disruption (< 24 hours)**
- Activate backup systems
- Notify affected team members
- No client communication required unless service is impacted
- Resume normal operations within 24 hours

**Tier 2 — Moderate Disruption (1-7 days)**
- Activate crisis management team
- Implement remote work protocols
- Proactively communicate with clients
- Daily status updates from COO
- Document all decisions and actions

**Tier 3 — Major Disruption (> 7 days)**
- Full crisis management protocol activated
- Board and investor notification
- Client-by-client communication plan
- Revenue protection measures activated
- External support engaged as needed

## Data Backup and Recovery

- All critical data backed up daily to off-site encrypted storage
- Recovery Time Objective (RTO): 4 hours for critical systems
- Recovery Point Objective (RPO): 24 hours maximum data loss
- Annual recovery drill required

## Key Contacts

All team members must have an up-to-date emergency contact list stored offline. The COO is the primary decision-maker during any Tier 2 or Tier 3 event.

## Plan Review

This plan is reviewed annually and updated after any significant company change or incident.`,
  },

  // ─── TALENT MANAGEMENT ─────────────────────────────────────────────────────
  {
    id: 'employee-handbook',
    title: 'Employee Handbook',
    department: 'talent',
    category: 'Fundamentals',
    description: 'Comprehensive guide to policies, expectations, and benefits for all employees.',
    lastUpdated: '2025-11-01',
    version: '4.0',
    tags: ['handbook', 'policies', 'HR', 'onboarding'],
    content: `# Employee Handbook

## Welcome to NeoNexus

This handbook is your guide to working at NeoNexus. It covers our culture, policies, benefits, and expectations. Please read it fully, ask questions freely, and reference it whenever you need clarity.

## Our Culture

We are a high-performance team that values autonomy, accountability, and continuous growth. We hire smart, driven people and trust them to do great work. We don't micromanage — we set clear expectations and measure results.

## Work Hours and Schedule

- Core hours: 10:00 AM – 4:00 PM (your local time zone)
- Flexible start: 7:00 AM – 10:00 AM
- Remote work: available to all team members (see Remote Work Policy)
- Overtime: pre-approved by manager required for any hour over 45/week

## Code of Conduct

All team members are expected to:
- Treat every colleague, client, and partner with respect
- Communicate honestly, even when it's uncomfortable
- Protect confidential company and client information
- Represent the company professionally in all interactions
- Report concerns or violations to HR without fear of retaliation

## Anti-Harassment Policy

NeoNexus has zero tolerance for harassment of any kind — sexual, racial, gender-based, or otherwise. All complaints are investigated promptly and confidentially. Substantiated violations result in immediate disciplinary action up to and including termination.

## Performance Expectations

- All employees receive a formal review twice per year (see Performance Review Template)
- Informal check-ins with manager at least monthly
- Clear OKRs or goals set quarterly
- Underperformance addressed through a structured improvement process

## Equipment and Technology

- Company laptops provided on day 1 (returned upon departure)
- Software licenses covered by the company for approved tools
- Personal device use permitted for approved apps only
- Data security protocols must be followed at all times

## Termination

Employment may end voluntarily (resignation) or involuntarily (termination). All departures include an exit interview, equipment return, and final paycheck processing per local law.`,
  },
  {
    id: 'onboarding-checklist',
    title: 'New Employee Onboarding Checklist',
    department: 'talent',
    category: 'Onboarding',
    description: 'Step-by-step checklist for successfully onboarding new team members.',
    lastUpdated: '2025-10-12',
    version: '2.3',
    tags: ['onboarding', 'checklist', 'new-hire', 'HR'],
    content: `# New Employee Onboarding Checklist

## Pre-Start (HR & Manager)

- [ ] Send offer letter and receive signed copy
- [ ] Confirm start date and first-day logistics
- [ ] Set up company email address
- [ ] Order and ship laptop (if remote)
- [ ] Add to all relevant Slack channels
- [ ] Grant access to required tools and systems
- [ ] Assign onboarding buddy
- [ ] Schedule first-week meetings
- [ ] Prepare workstation (if in-office)
- [ ] Add to payroll and benefits systems

## Day 1

- [ ] Welcome call/meeting with manager
- [ ] IT setup and system access verification
- [ ] Review Employee Handbook together
- [ ] Introduce to team (virtual or in-person)
- [ ] Office/workspace tour (if applicable)
- [ ] Review first-week schedule
- [ ] Set up HR portal and complete initial paperwork
- [ ] Emergency contact information collected

## Week 1

- [ ] 1:1 with every direct teammate
- [ ] 1:1 with department head
- [ ] Read all department fundamentals documents
- [ ] Shadow key team workflows
- [ ] Complete required compliance training
- [ ] Review role-specific OKRs or goals
- [ ] Access all required platforms confirmed
- [ ] End-of-week check-in with manager

## Month 1

- [ ] Complete role-specific training program
- [ ] First project or task assigned and underway
- [ ] 30-day review meeting with manager
- [ ] Benefits enrollment completed
- [ ] Emergency contact info updated in HR system
- [ ] Feedback given on onboarding experience (anonymized survey)

## Month 3

- [ ] 90-day performance review
- [ ] Goals for remainder of first year set
- [ ] Confirm all system access is appropriate
- [ ] Cultural fit and satisfaction check-in

## Onboarding Buddy Responsibilities

The onboarding buddy (assigned peer, not manager) should:
- Check in daily during week 1
- Be available for informal questions
- Provide candid cultural context
- Facilitate social integration with the team`,
  },
  {
    id: 'performance-review-template',
    title: 'Performance Review Template',
    department: 'talent',
    category: 'Performance',
    description: 'Standard template for bi-annual performance reviews.',
    lastUpdated: '2025-09-01',
    version: '1.8',
    tags: ['performance', 'review', 'HR', 'evaluation'],
    content: `# Performance Review Template

## Review Information

- **Employee Name:**
- **Role:**
- **Department:**
- **Review Period:** (e.g., Q1-Q2 2025)
- **Manager:**
- **Review Date:**

## Self-Assessment (Completed by Employee)

### Goal Achievement
List each goal from the previous period and rate achievement:
- Goal 1: [Description] — Achievement: [ ] Exceeded / [ ] Met / [ ] Partially Met / [ ] Not Met
- Goal 2: [Description] — Achievement: [ ] Exceeded / [ ] Met / [ ] Partially Met / [ ] Not Met
- Goal 3: [Description] — Achievement: [ ] Exceeded / [ ] Met / [ ] Partially Met / [ ] Not Met

### Strengths
What do you consider your top 2-3 strengths this period? Provide specific examples.

### Areas for Growth
What 1-2 areas do you want to develop in the next review period?

### Career Goals
Where do you want to be in 1 year? 3 years? What support do you need?

## Manager Assessment

### Performance Rating

| Competency              | Rating (1-5) | Notes |
|-------------------------|--------------|-------|
| Quality of Work         |              |       |
| Productivity            |              |       |
| Communication           |              |       |
| Collaboration           |              |       |
| Initiative              |              |       |
| Problem Solving         |              |       |
| Adaptability            |              |       |

**Rating Scale:** 1 = Below Expectations, 2 = Developing, 3 = Meets Expectations, 4 = Exceeds Expectations, 5 = Outstanding

### Summary Assessment
(Narrative assessment of overall performance, key contributions, and growth areas)

### Goals for Next Period
1.
2.
3.

## Development Plan

**Recommended Training/Development:**

**Stretch Assignments:**

**Mentorship Needs:**

## Compensation Review

- Current Salary:
- Recommended Adjustment: [ ] None / [ ] Merit Increase / [ ] Promotion
- If increase: Percentage and effective date

## Signatures

- Employee: ___________________ Date: ___________
- Manager: ___________________ Date: ___________
- HR: ________________________ Date: ___________`,
  },
  {
    id: 'job-description-templates',
    title: 'Job Description Templates',
    department: 'talent',
    category: 'Hiring',
    description: 'Standardized templates for writing consistent, effective job descriptions.',
    lastUpdated: '2025-10-18',
    version: '1.6',
    tags: ['job-description', 'hiring', 'templates', 'recruiting'],
    content: `# Job Description Templates

## Template Structure

All NeoNexus job descriptions follow this standardized format to ensure consistency, legal compliance, and candidate clarity.

## Standard Job Description Template

---

**[JOB TITLE]**
**Department:** [Department Name]
**Location:** [City, State / Remote / Hybrid]
**Type:** [Full-time / Part-time / Contract]
**Reports to:** [Manager Title]

### About NeoNexus
NeoNexus is a next-generation business operating system built for modern, high-performance teams. We are a [size] company growing fast and building the future of work infrastructure. [2-3 lines on culture and mission.]

### The Role
[1-2 paragraphs describing the role's core purpose, what success looks like, and why this position matters to the company right now.]

### What You'll Do
- [Primary responsibility — start with a strong verb]
- [Secondary responsibility]
- [Third responsibility]
- [Continue with 5-8 total bullets]

### What We're Looking For
**Required:**
- [X] years of experience in [relevant field]
- Demonstrated ability to [key skill]
- Strong [communication/analytical/technical] skills
- [Other requirements]

**Nice to Have:**
- Experience with [specific tool or domain]
- Background in [related area]

### Why Join Us
- Competitive salary: [range or "competitive, based on experience"]
- [Benefits highlights: health, PTO, remote work, etc.]
- Fast-paced, high-growth environment
- Direct impact on company direction
- Strong team culture built on trust and autonomy

### How to Apply
[Application instructions]

---

## Writing Guidelines

**Be specific.** Vague job descriptions attract unfocused applicants. List real responsibilities, real skills, real expectations.

**Be honest.** Don't oversell the role. Set expectations accurately — it saves everyone time.

**Be inclusive.** Use gender-neutral language. Avoid jargon that excludes non-traditional candidates.

**Be concise.** Target 300-500 words. If it's longer, cut it.`,
  },
  {
    id: 'compensation-structure',
    title: 'Compensation & Salary Structure',
    department: 'talent',
    category: 'Compensation',
    description: 'Salary bands, bonus structures, and equity guidelines.',
    lastUpdated: '2025-11-01',
    version: '2.0',
    tags: ['compensation', 'salary', 'equity', 'bonus'],
    content: `# Compensation & Salary Structure

## Philosophy

NeoNexus compensates based on role scope, market data, and individual performance. We aim to pay at the 60th-75th percentile of market for all roles. Compensation is reviewed annually and tied to performance outcomes.

## Salary Bands

### Individual Contributors

| Level | Title Example       | Band Range        |
|-------|---------------------|-------------------|
| IC1   | Associate / Junior  | $55,000 – $75,000 |
| IC2   | Mid-Level           | $75,000 – $100,000|
| IC3   | Senior              | $100,000 – $130,000|
| IC4   | Staff               | $130,000 – $160,000|
| IC5   | Principal           | $160,000 – $200,000|

### Management Track

| Level | Title Example       | Band Range        |
|-------|---------------------|-------------------|
| M1    | Team Lead           | $90,000 – $120,000|
| M2    | Manager             | $120,000 – $150,000|
| M3    | Senior Manager      | $150,000 – $185,000|
| M4    | Director / VP       | $185,000 – $250,000|
| M5    | C-Suite             | $250,000+          |

## Bonus Structure

**Annual Performance Bonus:**
- IC1-IC2: 5-10% of base
- IC3-IC4: 10-15% of base
- IC5+: 15-20% of base
- Management: 15-25% of base

Bonuses are paid annually in Q1 for the prior year's performance. Payout requires employment at time of payment and a performance rating of 3 or above.

## Equity

Full-time employees at IC3 and above receive equity grants in the form of stock options:
- 4-year vesting schedule with 1-year cliff
- Grant size based on role level and performance
- Refresher grants available for high performers

## Merit Increases

- Annual increases processed in January
- Range: 0% (below expectations) to 15% (outstanding performance)
- Average increase target: 5% per year
- Promotions separate from merit increases

## Confidentiality

Employees are encouraged (not required) to keep their compensation confidential. Retaliation for discussing compensation is prohibited.`,
  },
  {
    id: 'benefits-overview',
    title: 'Employee Benefits Overview',
    department: 'talent',
    category: 'Benefits',
    description: 'Summary of all employee benefits including health, 401k, and perks.',
    lastUpdated: '2025-01-01',
    version: '3.1',
    tags: ['benefits', 'health', '401k', 'perks'],
    content: `# Employee Benefits Overview

## Health & Wellness

**Medical Insurance**
- Company covers 80% of employee premium, 60% of dependent premium
- Choice of PPO or HDHP plans
- Effective first day of employment

**Dental Insurance**
- Company covers 70% of employee premium
- Covers preventive, basic, and major dental work
- Orthodontia covered at 50% up to $2,000 lifetime

**Vision Insurance**
- Company covers 100% of employee premium
- Annual eye exam and $200 frame/contact allowance

**Mental Health**
- 12 free therapy sessions per year through EAP
- Mental health days included in PTO (no documentation required for 1-2 days)

## Financial Benefits

**401(k)**
- 4% company match, 100% vested immediately
- Eligible from day 1 of employment
- Investment options include index funds and target-date funds

**FSA/HSA**
- Flexible Spending Account (FSA): up to $2,850/year pre-tax
- Health Savings Account (HSA): available with HDHP plan

## Time Off

See PTO & Leave Policy for full details:
- 20 days PTO (accrued)
- 10 company holidays
- 5 sick days (separate from PTO)
- 12 weeks paid parental leave (all parents)

## Professional Development

- $2,000 annual learning budget per employee
- Conference attendance supported (1 per year minimum)
- Internal mentorship program
- LinkedIn Learning access included

## Remote Work Perks

- $1,500 home office setup stipend (new employees)
- $500/year home office refresh budget
- Internet reimbursement: up to $75/month
- Monthly co-working day reimbursement: up to $200/month

## Other Perks

- Company laptop (MacBook Pro or equivalent)
- Monthly team social events
- Annual company retreat
- Employee referral bonus: $2,000 per successful hire`,
  },
  {
    id: 'pto-policy',
    title: 'PTO & Leave Policy',
    department: 'talent',
    category: 'Time Off',
    description: 'Vacation, sick leave, holidays, and parental leave policies.',
    lastUpdated: '2025-01-01',
    version: '2.2',
    tags: ['PTO', 'vacation', 'leave', 'holidays'],
    content: `# PTO & Leave Policy

## Vacation (PTO)

NeoNexus offers 20 days of paid time off per year, accrued at 1.67 days per month.

**Accrual:**
- Year 1-2: 20 days/year
- Year 3-4: 25 days/year
- Year 5+: 30 days/year

**Carryover:** Up to 5 unused days may roll over to the next calendar year.

**Requesting PTO:**
- 1-2 days: 48-hour advance notice to manager
- 3-5 days: 1-week advance notice
- 5+ days: 2-week advance notice
- Holiday period (Dec 23 – Jan 2): 4-week advance notice

## Sick Leave

5 sick days per year, separate from PTO. Sick days do not accrue and do not roll over.

- No documentation required for 1-2 consecutive sick days
- Doctor's note may be requested for 3+ consecutive sick days
- Sick days can be used for personal illness, family member illness, or medical appointments

## Company Holidays

NeoNexus observes 10 paid holidays per year:
- New Year's Day
- Martin Luther King Jr. Day
- Presidents' Day
- Memorial Day
- Independence Day
- Labor Day
- Thanksgiving Day
- Day after Thanksgiving
- Christmas Eve
- Christmas Day

Employees may swap company holidays for personally significant holidays (religious or cultural) with manager approval.

## Parental Leave

- **Primary caregiver:** 12 weeks paid leave
- **Secondary caregiver:** 4 weeks paid leave
- Eligible after 6 months of employment
- Applies to birth, adoption, and foster placement
- Leave must begin within 12 months of birth/placement

## Bereavement Leave

- Immediate family (spouse, child, parent, sibling): 5 days
- Extended family (grandparent, in-law, aunt/uncle): 3 days
- Close friend or colleague: 1 day

## Unpaid Leave

Extended unpaid leave may be approved for personal circumstances. Requests reviewed case-by-case by HR and manager.`,
  },
  {
    id: 'remote-work-policy',
    title: 'Remote Work Policy',
    department: 'talent',
    category: 'Work Arrangements',
    description: 'Guidelines and expectations for remote and hybrid team members.',
    lastUpdated: '2025-09-15',
    version: '1.7',
    tags: ['remote', 'hybrid', 'work-from-home', 'policy'],
    content: `# Remote Work Policy

## Our Remote-First Approach

NeoNexus is a remote-friendly organization. The majority of our team works remotely full-time, and we've built our culture, tools, and processes to reflect this reality.

## Eligibility

All full-time employees are eligible for remote work. Some roles may require periodic in-person presence for client meetings, team sprints, or specific project needs.

## Work Environment Requirements

Employees working remotely are responsible for:
- A dedicated, professional workspace free from excessive distractions during working hours
- Reliable high-speed internet (minimum 25 Mbps download, 10 Mbps upload)
- A quiet environment for video calls
- Physical security of company devices and data

NeoNexus provides a $1,500 home office stipend and up to $75/month internet reimbursement to support these requirements.

## Availability Standards

**Core Hours (All Time Zones):** 10:00 AM – 4:00 PM in your local time zone
**Response Time:** Slack messages responded to within 2 hours during core hours; email within 24 hours.
**Status Updates:** Calendar should reflect actual availability; update status in messaging apps when unavailable.
**Video Calls:** Camera on for 1:1s and small team meetings (6 people or fewer) unless discussed otherwise.

## Communication Expectations

Remote employees should over-communicate by default. When in doubt, share updates proactively rather than waiting to be asked. Document decisions and outcomes in writing.

## Travel and In-Person Requirements

- All-hands or company retreats: 1-2 times per year (travel covered by NeoNexus)
- Team sprints: as needed, agreed upon with at least 4 weeks' notice
- Client meetings: as required by role

## Security

- VPN required when accessing company systems on non-company networks
- Screen lock enabled; no company data on personal devices unless in approved MDM
- Immediate reporting required for lost/stolen devices

## Performance in Remote Settings

Remote employees are evaluated on output and results, not hours logged. Clear goals, regular check-ins, and transparent communication replace proximity as the measure of engagement.`,
  },

  // ─── CONTENT TEAM ──────────────────────────────────────────────────────────
  {
    id: 'brand-voice-guide',
    title: 'Brand Voice & Tone Guide',
    department: 'content',
    category: 'Brand',
    description: 'The definitive guide to how NeoNexus communicates with the world.',
    lastUpdated: '2025-10-01',
    version: '2.0',
    tags: ['brand', 'voice', 'tone', 'writing'],
    content: `# Brand Voice & Tone Guide

## Who We Are in Words

NeoNexus communicates like a trusted, sharp advisor — someone who knows their stuff, says it plainly, and doesn't waste your time. We are confident without being arrogant, smart without being academic, and direct without being harsh.

## Core Voice Attributes

**Clear.** We say what we mean. No jargon, no filler, no corporate doublespeak. If it can be said in 10 words, don't use 20.

**Confident.** We take positions. We don't hedge everything with "might," "could," and "potentially." We know what we know and we say it.

**Human.** We write for people, not institutions. Contractions are fine. First person is encouraged. Warmth is a feature, not a weakness.

**Smart-casual.** The intelligence shows in the ideas, not in the complexity of the vocabulary. Write at an accessible level for a business-literate audience.

## Tone by Context

**Marketing/Website:** Energetic, inspiring, forward-looking. Lead with benefit. Use active verbs.
**Documentation:** Precise, helpful, calm. No fluff. Steps are numbered. Everything is findable.
**Email/Support:** Warm, professional, solution-focused. Acknowledge first, fix second, confirm third.
**Social Media:** Conversational, timely, personality-forward. One clear idea per post.
**Error Messages:** Never blame the user. Be direct about what happened and what to do next.

## Words We Use

- "We" and "you" over "the company" and "the user"
- "Build" over "leverage"
- "Help" over "empower" (used sparingly)
- "Fast" over "agile" (unless in tech context)

## Words We Avoid

- "Synergy," "paradigm," "holistic," "deep dive," "circle back"
- Passive voice where active is possible
- "Simply" or "just" (dismissive to people who find things hard)
- Exclamation marks in professional contexts (1 per email max)

## Inclusive Language

We use gender-neutral language. We avoid idioms that exclude non-native speakers. We don't use ableist language.`,
  },
  {
    id: 'content-calendar-template',
    title: 'Content Calendar Template',
    department: 'content',
    category: 'Planning',
    description: 'Monthly content planning template for all channels.',
    lastUpdated: '2025-10-10',
    version: '1.4',
    tags: ['content-calendar', 'planning', 'editorial', 'social'],
    content: `# Content Calendar Template

## Overview

The content calendar is the single source of truth for all planned content across NeoNexus channels. It is updated weekly by the Content Manager and reviewed by the VP of Content every Monday.

## Calendar Structure

Each content item should include:
- **Date/Time:** Scheduled publication date and time
- **Platform:** Where it publishes (Blog, LinkedIn, Twitter/X, Instagram, Email, YouTube)
- **Content Type:** Article, video, carousel, newsletter, thread, etc.
- **Title/Topic:** Working title or topic description
- **Goal:** Awareness / Engagement / Conversion / Retention
- **Target Audience:** Persona or segment
- **Status:** Idea / Brief / In Progress / In Review / Scheduled / Published
- **Owner:** Content creator responsible
- **Notes:** Links to briefs, assets, or special instructions

## Monthly Planning Cadence

**Last week of month:**
- Content Manager drafts next month's calendar
- Department heads submit content requests
- VP reviews and prioritizes

**First Monday of month:**
- Full team reviews calendar
- Assets and briefs assigned
- Production schedule confirmed

**Weekly:**
- Status updates on all in-progress items
- Upcoming week locked (no changes without approval)
- Analytics from previous week reviewed

## Content Mix Guidelines

### Blog (8-12 posts/month)
- 40% educational/how-to
- 30% thought leadership
- 20% product/company news
- 10% customer stories

### Social Media (daily)
- LinkedIn: 1 post/day — professional, value-driven
- Twitter/X: 2-3 posts/day — commentary, tips, engagement
- Instagram: 4-5 posts/week — visual, behind-the-scenes, culture

### Email Newsletter (weekly)
- Sent every Tuesday at 10:00 AM EST
- Format: Intro + 3 featured pieces + 1 CTA

## Seasonal Planning

Q1: New year, goal-setting, planning themes
Q2: Growth, spring campaigns, mid-year reviews
Q3: Innovation, back-to-business, product highlights
Q4: Reflection, year-end, holiday campaigns`,
  },
  {
    id: 'social-media-strategy',
    title: 'Social Media Strategy',
    department: 'content',
    category: 'Strategy',
    description: 'Platform strategy, posting cadence, audience targeting, and KPIs.',
    lastUpdated: '2025-10-15',
    version: '1.3',
    tags: ['social-media', 'strategy', 'LinkedIn', 'marketing'],
    content: `# Social Media Strategy

## Strategic Objectives

Our social media presence serves four goals:
1. **Brand Awareness** — Establish NeoNexus as a recognized name in business operations
2. **Thought Leadership** — Position our team as experts in operations, scaling, and business systems
3. **Community Building** — Create an engaged audience of business leaders and operators
4. **Lead Generation** — Convert engaged followers into prospects

## Platform Strategy

### LinkedIn (Primary)
**Audience:** Founders, operators, VPs, COOs, HR leaders
**Tone:** Professional, insightful, occasionally candid
**Content:** Long-form posts, frameworks, system breakdowns, company milestones
**KPI:** Impressions, engagement rate, follower growth, profile clicks
**Cadence:** 1 post/day, 5 days/week

### Twitter/X (Secondary)
**Audience:** Tech-savvy operators, startup community, entrepreneurs
**Tone:** Sharp, direct, conversational
**Content:** Hot takes, quick tips, threads, industry commentary
**KPI:** Impressions, retweets, link clicks
**Cadence:** 2-3 posts/day, 7 days/week

### Instagram (Supplementary)
**Audience:** Creative professionals, design-conscious operators
**Tone:** Visually driven, culture-forward
**Content:** Team culture, design assets, quote cards, product screens
**KPI:** Reach, saves, profile visits
**Cadence:** 4-5 posts/week

## Content Pillars (LinkedIn)

1. **Systems & Frameworks** (30%) — Operational frameworks, templates, processes
2. **Business Insights** (25%) — Data, trends, industry commentary
3. **Company Culture** (20%) — Team, values, behind-the-scenes
4. **Product/Service Highlight** (15%) — Features, use cases, client results
5. **Community Engagement** (10%) — Polls, questions, reposts

## KPIs and Targets

| Metric                    | Monthly Target |
|---------------------------|----------------|
| LinkedIn followers        | +500           |
| LinkedIn engagement rate  | >3.5%          |
| Twitter impressions       | 100K+          |
| Instagram reach           | 20K+           |
| Total social-to-web leads | 50+            |`,
  },
  {
    id: 'blog-post-guidelines',
    title: 'Blog Post Guidelines',
    department: 'content',
    category: 'Editorial',
    description: 'Standards for researching, writing, and publishing blog content.',
    lastUpdated: '2025-09-20',
    version: '2.1',
    tags: ['blog', 'writing', 'SEO', 'editorial'],
    content: `# Blog Post Guidelines

## Purpose

Our blog is the primary vehicle for demonstrating expertise, driving organic traffic, and building trust with our audience. Every post should deliver genuine value to the reader — not just fill space.

## Content Standards

**Minimum word count:** 1,000 words (for long-form; short posts 500+ words)
**Target word count:** 1,500-2,500 words
**Reading level:** 8th-10th grade (Flesch-Kincaid)
**Structure:** All posts require H2 and H3 subheadings for scanability

## Post Types

**How-To Guides** — Step-by-step process posts. Lead with the outcome. Number all steps.
**Frameworks** — Structured thinking tools. Include a visual or table where possible.
**Opinion/Commentary** — Take a clear, defensible position. No fence-sitting.
**Case Studies** — Real-world examples with specific results. Always get client permission.
**Roundups** — Curated lists with original commentary. Minimum 5 items.

## SEO Requirements

Every post requires:
- Target keyword identified before writing begins
- Keyword in title, first paragraph, and at least 2-3 H2s
- Meta description: 150-160 characters, include keyword
- Alt text on all images
- Internal link to at least 2 other NeoNexus pages
- External links to 2-3 authoritative sources

## Writing Process

1. Keyword research → identify target keyword and search intent
2. Outline approved by Content Manager before writing begins
3. First draft submitted 48 hours before scheduled publish date
4. Peer edit: grammar, clarity, structure
5. SEO review: optimization check
6. Manager approval: strategic alignment
7. Final proofread and publish

## Formatting Standards

- Use short paragraphs (2-4 sentences max)
- Use bullet points for lists of 3+ items
- Use bold for key terms and takeaways
- Include a clear CTA at the end
- Feature image required (1200×628px minimum)`,
  },
  {
    id: 'video-production-workflow',
    title: 'Video Production Workflow',
    department: 'content',
    category: 'Production',
    description: 'End-to-end workflow for planning, shooting, and publishing video content.',
    lastUpdated: '2025-10-22',
    version: '1.2',
    tags: ['video', 'production', 'workflow', 'YouTube'],
    content: `# Video Production Workflow

## Video Strategy

Video content serves three primary goals: education, brand awareness, and conversion. Each video should have a clear objective and measured outcome before entering production.

## Production Stages

### Stage 1: Pre-Production (2-4 days)
- Define video objective and target audience
- Write script or detailed outline
- Get script approved by Content Manager
- Schedule filming (location, talent, equipment)
- Prepare any graphics, slides, or B-roll list
- Equipment checklist signed off

### Stage 2: Production (1 day)
- Camera: record in 4K minimum, 30fps standard / 60fps for action
- Audio: lavalier mic or cardioid mic, recorded separately if possible
- Lighting: 3-point lighting for talking head; natural light acceptable for informal content
- B-roll: minimum 3:1 ratio to talking head footage
- Always record backup audio
- Review footage same day

### Stage 3: Post-Production (2-5 days)
- Edit assembly cut within 24 hours of filming
- Add lower thirds, title cards, and branded intro/outro
- Color grade to match brand palette
- Add captions (auto-generated + manually reviewed)
- Music licensed from approved library only
- Manager review of rough cut
- Final revisions (1 round max based on feedback)

### Stage 4: Publishing
- Export specs: 1080p minimum, .mp4 format
- YouTube: title (with keyword), description (300+ words), chapters, tags, thumbnail
- Social cuts: 60-second cut for LinkedIn/Instagram, 30-second cut for stories
- Schedule at optimal time (Tuesday-Thursday, 10 AM-12 PM)

## Equipment Standards

- Primary camera: Sony A7 IV or equivalent
- Lens: 24-70mm f/2.8 or 50mm prime for talking head
- Audio: Rode Wireless Go II
- Lighting: Elgato Key Light (office) or LED panel kit

## Brand Standards in Video

- Intro/outro: 3 seconds each, with music fade
- Lower thirds: white text, dark background, company font
- Color grading: slightly cooler, high-contrast look consistent across all videos`,
  },
  {
    id: 'design-standards',
    title: 'Visual Design Standards',
    department: 'content',
    category: 'Brand',
    description: 'Typography, colors, spacing, and visual guidelines for all branded materials.',
    lastUpdated: '2025-08-01',
    version: '3.0',
    tags: ['design', 'brand', 'typography', 'colors'],
    content: `# Visual Design Standards

## Brand Identity

NeoNexus visual identity is built on precision, modernity, and technical confidence. Every visual asset should feel intentional, premium, and unmistakably ours.

## Color Palette

**Primary Colors:**
- NeoNexus Cyan: #00D4FF — Primary brand color; CTAs, highlights, accents
- Deep Navy: #0D0D16 — Primary background; digital-first contexts
- Pure White: #FFFFFF — Body copy on dark backgrounds

**Secondary Colors:**
- Electric Purple: #A855F7 — Secondary accent; gradients, highlights
- Emerald Green: #10B981 — Success states, growth metrics
- Amber: #F59E0B — Warnings, attention callouts
- Alert Red: #EF4444 — Errors, critical alerts

**Neutral Scale:**
- Gray 100: #F3F4F6
- Gray 300: #D1D5DB
- Gray 500: #6B7280
- Gray 700: #374151
- Gray 900: #111827

## Typography

**Primary Typeface:** Inter (Google Fonts)
- H1: 48px, 700 weight, tracking -1px
- H2: 36px, 600 weight, tracking -0.5px
- H3: 24px, 600 weight
- Body: 16px, 400 weight, line-height 1.6
- Caption: 12px, 400 weight, tracking 0.3px

**Code/Monospace:** JetBrains Mono
- Used in technical documentation, code blocks, stats

## Spacing System

Base unit: 4px. All spacing uses multiples of 4:
- xs: 4px, sm: 8px, md: 16px, lg: 24px, xl: 32px, 2xl: 48px, 3xl: 64px

## Logo Usage

- Minimum size: 120px wide on digital; 1 inch on print
- Clear space: Equal to the height of the "N" in NeoNexus on all sides
- Approved on: White, Dark Navy, Cyan backgrounds only
- Never distort, rotate, recolor, or add effects to the logo

## Asset Templates

All team members use approved Figma templates for:
- Presentation decks
- Social media graphics
- Email headers
- Document covers`,
  },
  {
    id: 'content-approval-process',
    title: 'Content Approval Process',
    department: 'content',
    category: 'Process',
    description: 'Review and approval workflow for all content before publication.',
    lastUpdated: '2025-10-05',
    version: '1.5',
    tags: ['approval', 'review', 'content', 'workflow'],
    content: `# Content Approval Process

## Purpose

A clear approval process protects brand integrity, ensures accuracy, and prevents costly mistakes. All content that represents NeoNexus publicly must pass through this process.

## Approval Tiers

### Tier 1: Internal Content
Applies to: Internal documentation, team communications, internal presentations.
Required approvals: Creator → Peer Review
Timeline: 24 hours

### Tier 2: External Content (Non-Campaign)
Applies to: Blog posts, social media posts, newsletters, website updates.
Required approvals: Creator → Content Manager → SEO/Brand Check
Timeline: 48-72 hours

### Tier 3: Campaign Content
Applies to: Paid ads, launch campaigns, PR materials, major announcements.
Required approvals: Creator → Content Manager → VP of Content → CEO (if company-wide)
Timeline: 5-7 business days

## Review Checklist

**Content Review (Creator self-check before submission):**
- [ ] Accuracy: all facts verified with sources
- [ ] Tone: matches Brand Voice Guide
- [ ] Structure: logical flow, clear headings
- [ ] CTA: clear next step for the reader
- [ ] Links: all links tested and working

**Brand Review (Content Manager):**
- [ ] Visual brand compliance (colors, fonts, logo)
- [ ] Voice and tone consistency
- [ ] Messaging alignment with current strategy
- [ ] Legal review triggered if needed

**Legal Triggers (automatic escalation):**
- Claims about competitors
- Statistics or research citations
- Client names or logos
- Any claim that could be construed as a guarantee

## Revision Policy

- **One round of major revisions** per approval cycle
- Revisions beyond scope reset the approval timer
- If content requires more than 2 revision cycles, escalate to VP

## Publication Authorization

Only the following roles may approve content for publication:
- Blog/Newsletter: Content Manager
- Social Media: Content Manager
- Press Releases: VP of Content + CEO
- Paid Advertising: VP of Content + CFO (budget confirmation)`,
  },
  {
    id: 'analytics-reporting-template',
    title: 'Analytics Reporting Template',
    department: 'content',
    category: 'Analytics',
    description: 'Monthly content performance reporting template and KPI benchmarks.',
    lastUpdated: '2025-11-01',
    version: '1.2',
    tags: ['analytics', 'reporting', 'KPIs', 'metrics'],
    content: `# Analytics Reporting Template

## Reporting Cadence

- **Weekly:** Engagement snapshot (social metrics, email opens)
- **Monthly:** Full content performance report
- **Quarterly:** Strategic review — channel performance vs. goals
- **Annual:** Year-in-review + next year planning

## Monthly Report Structure

### Section 1: Executive Summary
- 3-5 bullet highlights from the month
- Top-performing content (by platform)
- Month-over-month growth for each primary KPI
- Key learnings and recommended actions

### Section 2: Channel Performance

**Blog / SEO**
| Metric              | This Month | Last Month | MoM Change |
|---------------------|------------|------------|------------|
| Organic Sessions    |            |            |            |
| New Users           |            |            |            |
| Avg. Time on Page   |            |            |            |
| Bounce Rate         |            |            |            |
| Conversions (leads) |            |            |            |

**Email Newsletter**
| Metric          | This Month | Benchmark |
|-----------------|------------|-----------|
| Subscribers     |            | —         |
| Open Rate       |            | >30%      |
| Click Rate      |            | >3%       |
| Unsubscribes    |            | <0.5%     |

**LinkedIn**
| Metric           | This Month | MoM Change |
|------------------|------------|------------|
| Impressions      |            |            |
| Engagement Rate  |            |            |
| Follower Growth  |            |            |
| Top Post         |            |            |

### Section 3: Content Audit

List all published content items with:
- Title, publish date, platform
- Performance vs. expectation (Exceeded / Met / Missed)
- Key insight from this piece

### Section 4: Recommendations

Top 3 recommendations for next month based on data:
1.
2.
3.`,
  },

  // ─── CHATTING ──────────────────────────────────────────────────────────────
  {
    id: 'communication-channels-guide',
    title: 'Communication Channels Guide',
    department: 'chatting',
    category: 'Fundamentals',
    description: 'Which channels to use for which types of communication — internal and external.',
    lastUpdated: '2025-10-01',
    version: '1.3',
    tags: ['communication', 'channels', 'Slack', 'tools'],
    content: `# Communication Channels Guide

## Purpose

Using the right communication channel for the right message saves time, reduces noise, and ensures nothing important gets lost. This guide defines when and how to use each channel.

## Internal Channels

### Slack (Primary Real-Time)
**Use for:**
- Quick questions and fast back-and-forth
- Team announcements (in designated announcement channels)
- Informal collaboration and social interaction
- Sharing links, files, and quick updates
- Status updates during active projects

**Don't use for:**
- Formal decisions (document these elsewhere)
- Complex discussions that need structure
- Anything that needs to be findable months later
- Sensitive HR or performance matters

**Key Channels:**
- #general — Company-wide announcements and culture
- #ops — Operations team and cross-team logistics
- #product — Product discussions and updates
- #wins — Celebrate team victories
- #random — Non-work chat and memes

### Email (Formal / External)
- Formal communications with legal weight
- Long-form updates for wide distribution
- External stakeholders
- Anything requiring a paper trail

### Project Management Tool (Task Tracking)
- All task assignments and deadlines
- Project status updates
- Detailed discussions about specific tasks
- File and asset storage

### Video Call (Synchronous Collaboration)
- Weekly team meetings
- 1:1s with manager
- Complex problem-solving sessions
- Client calls and demos

## External Channels

### Client Communications
- Preferred channel: Email for formal; Slack Connect for active project clients
- Response time: within 4 business hours for emails, 2 hours for Slack
- Escalations: phone call or video call immediately

### Customer Support
- Primary: In-app chat
- Secondary: Email support@neonexus.com
- Priority customers: Dedicated Slack channel

## Channel Health

Channels are reviewed quarterly. Inactive channels are archived. New channels require approval from the VP of Operations.`,
  },
  {
    id: 'response-time-standards',
    title: 'Response Time Standards',
    department: 'chatting',
    category: 'Standards',
    description: 'Expected response times for all communication channels and urgency levels.',
    lastUpdated: '2025-09-15',
    version: '1.1',
    tags: ['response-time', 'SLA', 'communication', 'standards'],
    content: `# Response Time Standards

## Why Response Times Matter

Consistent, predictable response times build trust — with clients, colleagues, and partners. These standards exist so everyone knows what to expect and can plan accordingly.

## Internal Response Times

### Slack
| Urgency        | Expected Response  | Definition                               |
|----------------|--------------------|------------------------------------------|
| Urgent (🔴)    | Within 30 minutes  | Marked explicitly urgent or @channel     |
| Normal (🟡)    | Within 2 hours     | Standard messages during core hours      |
| Low (🟢)       | By end of day      | FYI messages or no clear action required |

### Email
| Urgency        | Expected Response  |
|----------------|-------------------|
| URGENT subject | Within 2 hours    |
| Normal         | Within 24 hours   |
| FYI/No reply   | No reply needed   |

### Project Management Tools
| Item Type        | Response    |
|------------------|-------------|
| Tagged comment   | Within 4 hours |
| Status question  | Same day   |
| General feedback | Within 24 hours |

## External / Client Response Times

### Standard Client Tier
- Email: Within 4 business hours
- Slack Connect: Within 2 business hours
- Phone (voicemail): Call back within 1 business hour

### Priority Client Tier
- Email: Within 2 business hours
- Slack Connect: Within 1 business hour
- Phone (voicemail): Call back within 30 minutes

### Support Requests
| Priority | First Response | Resolution Target |
|----------|----------------|-------------------|
| Critical | 15 minutes     | 2 hours           |
| High     | 1 hour         | 8 hours           |
| Medium   | 4 hours        | 24 hours          |
| Low      | 24 hours       | 5 business days   |

## Out-of-Office

When unavailable for more than 2 hours during core hours:
- Set Slack status with return time
- Enable email auto-reply with expected return and backup contact
- Reassign urgent items before going offline

## Escalation

If response time SLAs are missed on client communications, escalate immediately to the department head and document the reason.`,
  },
  {
    id: 'customer-support-scripts',
    title: 'Customer Support Scripts',
    department: 'chatting',
    category: 'Support',
    description: 'Approved scripts and templates for common customer support scenarios.',
    lastUpdated: '2025-11-01',
    version: '2.0',
    tags: ['support', 'scripts', 'customer', 'templates'],
    content: `# Customer Support Scripts

## Introduction

These scripts are guides, not verbatim scripts. Adapt them to the specific situation while staying within the tone and substance guidelines.

## General Support Principles

- Acknowledge before solving
- Empathize without over-apologizing
- Be specific about timelines — never say "soon"
- Confirm resolution before closing

---

## Script Templates

### Welcome / First Contact
"Hi [Name], welcome to NeoNexus support! I'm [Agent Name] and I'll be helping you today. I've taken a quick look at your account and [OR: Could you tell me more about] the issue you're experiencing?"

### Acknowledging an Issue
"I completely understand how frustrating this is, especially when it impacts your workflow. Let me look into this right now and get you a clear answer."

### Requesting More Information
"To help resolve this as quickly as possible, could you let me know:
- [Specific question 1]
- [Specific question 2]
The more detail you can share, the faster I can get this sorted for you."

### Issue Escalation (to Tier 2)
"This is definitely something I want to get resolved properly for you. I'm going to loop in our [technical/billing/senior] team who can give this the attention it needs. You'll hear from [Name or 'a specialist'] within [timeframe]. You'll be CC'd on everything so you have full visibility."

### Billing Dispute
"Thank you for flagging this. I can see the charge in question. Let me review your account details — I want to make sure this is correct and, if not, we'll get it corrected immediately. Can I confirm your account email is [email]?"

### Feature Not Available
"That's great feedback and you're not the first person to mention this. While this feature isn't currently available, I've logged this as a request for our product team. In the meantime, here's the closest alternative you could use: [workaround]."

### Closing a Resolved Ticket
"I'm glad we got that sorted out! Is there anything else I can help you with today? If you run into anything else, don't hesitate to reach out — we're always here. Have a great rest of your day!"

### Follow-Up After Resolution
"Hi [Name], just checking in to make sure everything is still working well after we [resolved X]. If you have any questions or run into anything, reply here and I'll be right on it."`,
  },
  {
    id: 'escalation-procedures',
    title: 'Escalation Procedures',
    department: 'chatting',
    category: 'Process',
    description: 'When and how to escalate issues internally and to clients.',
    lastUpdated: '2025-10-08',
    version: '1.4',
    tags: ['escalation', 'process', 'support', 'crisis'],
    content: `# Escalation Procedures

## Purpose

Not every issue can or should be resolved at the first point of contact. These procedures ensure that complex, sensitive, or high-impact issues are escalated to the right people without delay.

## Escalation Triggers

### Automatic Escalation Required:
- Any client threatening to cancel or reduce contract
- Service outage affecting multiple clients
- Data security or privacy concern
- Legal or compliance issue
- Media inquiry or public complaint
- Any issue unresolved after 2 hours at current tier

### Use Judgment — May Require Escalation:
- Billing dispute over $500
- Feature request from a high-value client
- Issue involving a named individual (personnel matter)
- Complex technical issue outside your expertise

## Escalation Tiers

### Tier 1: Front-Line Support
- Handles standard inquiries, account questions, basic troubleshooting
- Escalation trigger: Cannot resolve within defined SLA

### Tier 2: Senior Support / Specialists
- Technical specialists, account managers, billing team
- Handles: complex technical issues, billing disputes, at-risk clients
- Escalation trigger: Issue has business impact or requires policy exception

### Tier 3: Management
- VP-level and above
- Handles: potential contract loss, legal issues, media, security incidents
- All Tier 3 escalations notify the COO within 1 hour

## Escalation Process

1. **Brief the escalation recipient** — Slack or call before transferring. Never cold-pass.
2. **Document everything** — Issue history, steps taken, client communication so far.
3. **Introduce the client** — "I've looped in [Name], who specializes in [area]."
4. **Stay on the thread** — Don't disappear. Be available for context.
5. **Own the follow-through** — Confirm resolution with client even after escalation.

## Escalation Log

All escalations are logged in the escalation tracker with:
- Date and time
- Client/contact name
- Issue description
- Escalated to (name + tier)
- Resolution and time to resolve`,
  },
  {
    id: 'community-guidelines',
    title: 'Community Guidelines',
    department: 'chatting',
    category: 'Community',
    description: 'Rules and standards for all NeoNexus community spaces.',
    lastUpdated: '2025-09-01',
    version: '1.2',
    tags: ['community', 'guidelines', 'rules', 'moderation'],
    content: `# Community Guidelines

## Our Community Vision

The NeoNexus community is a space for operators, founders, and business leaders to learn, share, and grow together. We protect the quality of this community with clear, consistently enforced guidelines.

## Core Standards

**Be respectful.** Disagree with ideas, never attack people. Critique is welcome; contempt is not.

**Be relevant.** Keep discussions on-topic. Off-topic posts may be moved or removed.

**Be honest.** No spam, no fake reviews, no self-promotion disguised as advice.

**Be constructive.** If you see a problem, propose a solution. Venting without intent is noise.

**Be inclusive.** Our community includes people from all backgrounds, experience levels, and perspectives. Write accordingly.

## What's Not Allowed

- Harassment, bullying, or personal attacks of any kind
- Spam, affiliate links, or unsolicited promotional content
- Sharing others' private information without consent
- Discriminatory language (race, gender, religion, age, disability, sexuality)
- Misleading or false information presented as fact
- Illegal content of any kind
- Competitor bashing or unprofessional comparisons

## Self-Promotion Policy

Sharing your own work is allowed when it's relevant and genuinely helpful. Rule of thumb: 80% contribution, 20% promotion. Always disclose your affiliation.

## Moderation Process

**First violation:** Warning with explanation
**Second violation:** 24-hour suspension and conversation with moderator
**Third violation:** 7-day suspension
**Severe violation:** Immediate permanent ban

Bans are reviewed by the Community Manager. Appeals must be submitted within 7 days.

## Moderator Standards

Moderators enforce rules consistently regardless of who the person is, their tenure, or their status. Moderation decisions are documented. Moderators cannot enforce rules selectively.

## Reporting Issues

Use the flagging tool or email community@neonexus.com. All reports are investigated within 24 hours.`,
  },
  {
    id: 'dm-templates',
    title: 'Direct Message Templates',
    department: 'chatting',
    category: 'Templates',
    description: 'Pre-approved DM templates for outreach, follow-ups, and partnership inquiries.',
    lastUpdated: '2025-10-20',
    version: '1.1',
    tags: ['DM', 'templates', 'outreach', 'LinkedIn'],
    content: `# Direct Message Templates

## Usage Guidelines

These templates are starting points. Personalize them — add a relevant observation, mutual connection, or specific detail. A template used verbatim is a spam message. A template adapted thoughtfully is a conversation starter.

**Golden Rules:**
- Lead with value, not your pitch
- Be specific — show you've done your research
- One clear call to action per message
- Never paste a wall of text

---

## Template Library

### Cold Outreach — LinkedIn (Prospect)
"Hi [Name], saw your post about [specific topic] and it resonated — we're working through the same challenge at NeoNexus. We've built [brief solution] that's helped teams like yours [specific outcome]. Worth a 15-minute conversation? Happy to share what's worked for us too."

### Warm Follow-Up (After Event/Conference)
"Great meeting you at [Event] last week, [Name]. Your take on [topic they mentioned] stuck with me. I'd love to continue that conversation — and show you something we're building that's directly relevant to what you're doing. Are you free this week?"

### Partnership Inquiry
"Hi [Name], I follow [Company] closely and I think there's a real opportunity for [NeoNexus + Company] to create value together. We work with [brief description of ICP] and our work complements yours in [specific way]. Would a quick 20-min call make sense to explore?"

### Reconnect (Dormant Connection)
"Hi [Name], it's been a while! I've been following [Company's recent news] and wanted to reach out. We've evolved a lot at NeoNexus too. Would love to catch up and see if there's anything we can do for each other — no agenda, just a conversation."

### Thank You / Post-Meeting
"[Name], thanks for your time today. Loved your insight on [specific point]. Sending over [next step item] now. Looking forward to [agreed next step]. Feel free to message if anything comes up before then."

### Referral Request
"Hi [Name], I've loved working with you on [project/context]. If you know anyone who's dealing with [problem we solve], I'd love an intro. And of course, if there's anything I can do for your network, say the word."`,
  },
  {
    id: 'crisis-communication-plan',
    title: 'Crisis Communication Plan',
    department: 'chatting',
    category: 'Crisis Management',
    description: 'How to communicate during a crisis — internally and externally.',
    lastUpdated: '2025-08-20',
    version: '1.0',
    tags: ['crisis', 'communication', 'PR', 'emergency'],
    content: `# Crisis Communication Plan

## Definition of a Crisis

A crisis is any event that: threatens the company's reputation, impacts client data or service delivery, results in significant media attention, or involves legal, financial, or safety risks.

## Crisis Communication Team

**Crisis Lead:** CEO (or COO if CEO unavailable)
**Communications:** VP of Content
**Operations:** COO
**Legal:** External counsel (on retainer)
**Client Relations:** VP of Operations or relevant department head

## Response Timeline

**First 30 minutes:** Gather facts, convene crisis team, draft initial internal message.
**First 2 hours:** Internal communication sent to all employees. Holding statement drafted for external use.
**First 4 hours:** Client communication sent to affected clients. Social monitoring active.
**First 24 hours:** Full public statement (if warranted). Spokesperson briefed. FAQ document ready.
**Ongoing:** Daily updates internally; public updates as situation develops.

## Communication Principles During a Crisis

**Be first.** Silence creates a vacuum that speculation fills.
**Be factual.** Only state what you know for certain. Acknowledge what you don't know.
**Be human.** Acknowledge impact on real people. Empathy is not weakness.
**Be clear.** Plain language. No corporate speak. Short sentences.
**Be consistent.** One spokesperson externally. All team members refer to the spokesperson.

## Holding Statement Template
"We're aware of [event] and are treating it with the utmost urgency. Our team is actively investigating and we are committed to [action you're taking]. We will share more information as soon as we have it. In the meantime, please direct all questions to [contact]."

## Internal Update Template
"Team — we want to keep you fully informed about [situation]. Here is what we know: [facts]. Here is what we're doing: [actions]. Here is what you should do: [employee guidance]. We will update you again by [time]."

## Post-Crisis Review

Within 2 weeks of resolution, conduct a crisis retrospective:
- What happened and how fast did we respond?
- What worked and what didn't?
- What changes to systems, processes, or training are needed?
- Update this plan based on learnings.`,
  },

  // ─── FINANCE ───────────────────────────────────────────────────────────────
  {
    id: 'budget-template',
    title: 'Annual Budget Template',
    department: 'finance',
    category: 'Planning',
    description: 'Structure and guidance for building the annual operating budget.',
    lastUpdated: '2025-01-15',
    version: '2.0',
    tags: ['budget', 'planning', 'finance', 'annual'],
    content: `# Annual Budget Template

## Budget Overview

The annual budget is built in Q4 for the following fiscal year. It serves as the financial plan against which all departmental spending is measured throughout the year.

## Budget Structure

### Revenue Projections

| Revenue Stream         | Q1     | Q2     | Q3     | Q4     | Annual |
|------------------------|--------|--------|--------|--------|--------|
| SaaS Subscriptions     | $      | $      | $      | $      | $      |
| Professional Services  | $      | $      | $      | $      | $      |
| Consulting Retainers   | $      | $      | $      | $      | $      |
| Other Revenue          | $      | $      | $      | $      | $      |
| **Total Revenue**      |        |        |        |        |        |

### Cost of Revenue (COR)

| Item                        | Annual Budget |
|-----------------------------|---------------|
| Hosting / Infrastructure    | $             |
| Third-party software (COGS) | $             |
| Contractor / delivery costs | $             |
| **Total COR**               |               |

### Operating Expenses by Department

| Department        | Personnel | Software | Marketing | Other | Total |
|-------------------|-----------|----------|-----------|-------|-------|
| Operations        |           |          |           |       |       |
| Talent Management |           |          |           |       |       |
| Content Team      |           |          |           |       |       |
| Finance           |           |          |           |       |       |
| Hiring            |           |          |           |       |       |
| **Total OpEx**    |           |          |           |       |       |

### Summary P&L

| Line               | Amount |
|--------------------|--------|
| Total Revenue      | $      |
| Cost of Revenue    | $      |
| **Gross Profit**   | $      |
| Operating Expenses | $      |
| **Operating Income** | $   |
| Other (interest, taxes) | $ |
| **Net Income**     | $      |

## Budget Process

- **September:** Department heads submit budget requests
- **October:** Finance team reviews and models scenarios
- **November:** Leadership alignment and negotiation
- **December:** Final approval by CEO and CFO
- **January 1:** Budget active

## Budget Variance Policy

Variances greater than 10% in any line item require written explanation to the CFO within 5 business days of the monthly close.`,
  },
  {
    id: 'expense-policy',
    title: 'Expense Reimbursement Policy',
    department: 'finance',
    category: 'Policy',
    description: 'What expenses are covered, approval requirements, and reimbursement process.',
    lastUpdated: '2025-06-01',
    version: '2.3',
    tags: ['expenses', 'reimbursement', 'policy', 'finance'],
    content: `# Expense Reimbursement Policy

## Overview

NeoNexus reimburses legitimate business expenses incurred while performing your role. This policy defines what qualifies, how to submit, and how quickly you'll be reimbursed.

## Approved Expense Categories

### Travel
- Airfare: Economy class for flights under 5 hours; business class permitted for 5+ hours (with VP approval)
- Ground transport: Uber/Lyft, taxi, rental car (economy) — parking receipts required
- Accommodation: Up to $250/night in major cities; $175/night elsewhere — Airbnb permitted at equivalent rate
- Meals while traveling: Up to $75/day (receipts required for items over $25)

### Meals & Entertainment
- Business meals: Up to $75/person with prior manager approval
- Team meals (manager-hosted): Up to $50/person, up to 8 people without CFO approval
- Client entertainment: Up to $150/person with VP approval
- Alcohol: Reimbursable as part of a meal only (max $20/person)

### Software & Subscriptions
- Must be on the approved software list OR have written manager approval before purchase
- Personal software with business use: not reimbursable

### Office & Equipment
- Home office supplies: up to $200/year without approval
- Equipment over $200: requires manager and finance pre-approval
- Company credit card required for equipment purchases over $500

## Non-Reimbursable Expenses
- Personal entertainment or activities
- Traffic fines or parking tickets
- Clothing (unless required uniform with pre-approval)
- Non-business meals without a clear business purpose
- Expenses submitted more than 90 days after incurrence

## Submission Process

1. Submit via the expense management platform (Expensify or equivalent)
2. Attach receipts for all items over $10
3. Include business purpose for each expense
4. Manager approval required before submission
5. Submit within 30 days of expense

## Reimbursement Timeline

Approved expenses are processed with the next payroll cycle (bi-weekly). Expense reports approved after the payroll cutoff are processed in the following cycle.`,
  },
  {
    id: 'invoice-template',
    title: 'Invoice Template & Guidelines',
    department: 'finance',
    category: 'Operations',
    description: 'Standard invoice format, terms, and guidelines for client billing.',
    lastUpdated: '2025-09-01',
    version: '1.5',
    tags: ['invoice', 'billing', 'clients', 'template'],
    content: `# Invoice Template & Guidelines

## Invoice Requirements

All client invoices must include the following elements to be legally compliant and professionally complete.

## Standard Invoice Layout

---

**NEONEXUS**
[Company Legal Name]
[Address]
[City, State, ZIP]
[Tax ID / EIN]

---

**INVOICE**
Invoice Number: INV-[YEAR]-[SEQUENTIAL NUMBER]
Invoice Date: [MM/DD/YYYY]
Due Date: [MM/DD/YYYY]

**Bill To:**
[Client Company Name]
[Contact Name]
[Address]
[Email]

---

| Description                    | Qty | Rate    | Amount  |
|--------------------------------|-----|---------|---------|
| [Service/Product Description]  |     | $       | $       |
| [Service/Product Description]  |     | $       | $       |

---

| Subtotal           | $      |
| Discount (if any)  | ($  )  |
| Tax (if applicable)| $      |
| **TOTAL DUE**      | **$**  |

---

**Payment Terms:** Net 30 (payment due within 30 days of invoice date)
**Payment Methods:** ACH Transfer, Wire Transfer, Check
**Bank Details:** [Attach separately for security]
**Late Payment:** 1.5% monthly interest on balances past due 30+ days

---

## Numbering System

Format: INV-YYYY-NNNN
Example: INV-2025-0042

Numbers are sequential and never reused. Keep the invoice register up to date in the finance tracker.

## Filing and Storage

All issued invoices stored in: Finance Drive > Invoices > [Year] > [Client Name]
All paid invoices marked "PAID" with date of payment and payment method.

## Disputed Invoices

Client disputes must be responded to within 48 hours. Document all disputes in the finance tracker. Escalate unresolved disputes to the CFO after 7 days.`,
  },
  {
    id: 'financial-reporting-schedule',
    title: 'Financial Reporting Schedule',
    department: 'finance',
    category: 'Reporting',
    description: 'Calendar and requirements for all financial reports.',
    lastUpdated: '2025-01-01',
    version: '1.4',
    tags: ['reporting', 'schedule', 'finance', 'monthly-close'],
    content: `# Financial Reporting Schedule

## Reporting Cadence

### Weekly Reports
**Cash Flow Update** — Every Monday by 9:00 AM
- Current cash position
- Expected inflows this week
- Expected outflows this week
- Burn rate vs. budget
- Owner: Finance Manager → CFO

### Monthly Reports (Due by the 10th of following month)

**Monthly Financial Package:**
1. Profit & Loss Statement (actual vs. budget)
2. Balance Sheet
3. Cash Flow Statement
4. Department variance report
5. Key metrics dashboard

**Distribution:** CFO → CEO → Department Heads
**Review Meeting:** 3rd Tuesday of each month, 2:00 PM

### Quarterly Reports (Due within 15 days of quarter end)

**Quarterly Business Review (Financial):**
- Revenue and MRR/ARR
- Gross margin trends
- OpEx by department
- Customer acquisition cost and LTV
- Headcount costs
- Forecast update for remaining year

**Distribution:** Full leadership team
**Review Meeting:** Last week of each quarter

### Annual Reports

**Annual Financial Statements** — Due by February 15th for prior year:
- Audited P&L
- Balance Sheet
- Cash Flow Statement
- Notes to financial statements

**Tax Filing Preparation** — March 15 (S-Corp/Partnership) or April 15 (C-Corp)

**Budget vs. Actuals Annual Review** — January board meeting

## Reporting Standards

All reports use the standardized chart of accounts. No ad-hoc reclassifications without CFO approval. All reports reconcile to the accounting system.

## Retention

Financial records retained for minimum 7 years per IRS requirements. Digital records backed up monthly to secure off-site storage.`,
  },
  {
    id: 'payment-terms',
    title: 'Payment Terms & Conditions',
    department: 'finance',
    category: 'Policy',
    description: 'Standard payment terms for clients and vendors, including late payment policies.',
    lastUpdated: '2025-07-01',
    version: '2.0',
    tags: ['payment', 'terms', 'net-30', 'billing'],
    content: `# Payment Terms & Conditions

## Client Payment Terms

### Standard Terms
- **Net 30:** Payment due within 30 days of invoice date
- All invoices sent on the 1st and 15th of each month
- Late payment: 1.5% per month on outstanding balances

### Preferred Terms (Incentivized)
- **Net 10:** 2% discount applied if paid within 10 days
- **Net 15:** 1% discount applied if paid within 15 days
- Discount applied to invoice subtotal before tax

### Advance/Retainer Terms
- New clients with contracts over $5,000: 50% deposit required before work begins
- Monthly retainers: invoiced on the 1st, due by the 15th
- Project work: milestone-based billing per contract

## Payment Methods Accepted
- ACH/bank transfer (preferred — no processing fee)
- Wire transfer ($25 fee applies, billed to client)
- Check (allow 5 business days for clearance before considering "paid")
- Credit card (3% processing fee applies — disclosed at invoice)

## Late Payment Policy

**30+ days overdue:**
- Automated reminder sent
- Account manager notified

**45+ days overdue:**
- Finance team personal outreach
- 1.5% late fee applied to outstanding balance
- Work may be paused per contract terms

**60+ days overdue:**
- CFO notification
- Formal demand letter sent
- Work paused immediately
- Payment plan may be offered

**90+ days overdue:**
- Sent to collections or legal counsel
- All active work suspended
- Future engagements require pre-payment

## Vendor Payment Terms

NeoNexus standard vendor payment terms:
- Default: Net 45
- Preferred vendors: Net 30
- Small vendors (<$1,000/month): Net 15

All vendor invoices processed by the 25th of each month for the following payment run.`,
  },
  {
    id: 'tax-documentation-guide',
    title: 'Tax Documentation Guide',
    department: 'finance',
    category: 'Compliance',
    description: 'Required tax documents, deadlines, and documentation requirements.',
    lastUpdated: '2025-01-01',
    version: '1.3',
    tags: ['tax', 'compliance', 'documentation', 'IRS'],
    content: `# Tax Documentation Guide

## Overview

This guide ensures all required tax documentation is collected, organized, and filed correctly and on time. Tax compliance is non-negotiable — late or incorrect filings result in penalties that damage both finances and reputation.

## Required Annual Documents

### Business Tax Documents

| Document              | Purpose                          | Deadline          |
|-----------------------|----------------------------------|-------------------|
| W-2 (per employee)    | Annual employee wage report      | January 31        |
| 1099-NEC (contractors)| Non-employee compensation        | January 31        |
| 1099-K (payments)     | Payment processor transactions   | January 31        |
| Form 1120/1120S       | Corporate income tax return      | March 15 or April 15 |
| Schedule K-1 (if applicable) | Partner income share    | March 15          |
| Quarterly 941         | Payroll tax deposits             | April/July/Oct/Jan |
| State tax filings     | Varies by state                  | Per state deadline|

### Contractor Requirements

Before issuing payment to any contractor:
- Collect Form W-9 (U.S. contractors)
- Collect Form W-8BEN (international contractors)
- Issue 1099-NEC by January 31 if payments exceed $600/year
- Keep W-9 on file for 4 years

## Record Keeping Requirements

The IRS requires retention of:
- Tax returns: minimum 7 years
- Employment tax records: 4 years
- Records supporting deductions: 3-7 years depending on type
- Corporate records: permanent

## Deductible Business Expenses

Commonly deductible expenses at NeoNexus:
- Salaries and contractor payments
- Office rent and utilities
- Software subscriptions
- Business travel (50% of meals)
- Marketing and advertising
- Professional development and training
- Legal and accounting fees
- Business insurance

## Sales Tax

Monitor sales tax nexus in all states where NeoNexus has employees or significant revenue. Engage tax counsel if nexus is established in a new state.`,
  },
  {
    id: 'revenue-tracking',
    title: 'Revenue Tracking & Forecasting',
    department: 'finance',
    category: 'Analytics',
    description: 'How to track, measure, and forecast revenue using NeoNexus metrics.',
    lastUpdated: '2025-11-01',
    version: '1.6',
    tags: ['revenue', 'MRR', 'ARR', 'forecasting'],
    content: `# Revenue Tracking & Forecasting

## Key Revenue Metrics

### Monthly Recurring Revenue (MRR)

MRR = Sum of all active subscription revenue in a given month

**MRR Components:**
- **New MRR:** Revenue from new customers this month
- **Expansion MRR:** Additional revenue from upgrades/upsells
- **Churn MRR:** Revenue lost from cancellations
- **Net New MRR:** New MRR + Expansion MRR − Churn MRR

**MRR Target:** Update monthly in the Finance Dashboard

### Annual Recurring Revenue (ARR)

ARR = MRR × 12

Track alongside MRR. ARR is the metric for investor and board communications.

### Other Revenue Metrics

| Metric                  | Definition                                  |
|-------------------------|---------------------------------------------|
| Customer LTV            | Avg. contract value × avg. customer lifespan|
| CAC                     | Total sales/marketing spend ÷ new customers |
| LTV:CAC Ratio           | Target: 3:1 or higher                       |
| Gross Margin            | (Revenue − COR) ÷ Revenue × 100             |
| Net Revenue Retention   | Ending MRR ÷ Beginning MRR × 100 (ex. new) |

## Revenue Forecasting

### Bottom-Up Forecast

1. Start with current MRR
2. Apply expected new sales pipeline (by probability tier)
3. Apply expected churn rate (historical average)
4. Add planned expansion revenue

### Top-Down Forecast

1. Start with market size and NeoNexus's share
2. Apply growth rate based on trend
3. Cross-reference with sales capacity

We use **bottom-up as primary** and top-down as a sanity check.

## Forecasting Model Inputs

Update these monthly in the financial model:
- Sales pipeline by stage (from CRM)
- Churn rate (trailing 3-month average)
- Expansion rate (average upsell revenue per account)
- New headcount impact on capacity

## Reporting

Revenue tracking dashboard updated weekly. Monthly forecast reviewed in the financial close meeting. Quarterly forecast presented to the board.`,
  },
  {
    id: 'profit-loss-overview',
    title: 'Profit & Loss Overview',
    department: 'finance',
    category: 'Reporting',
    description: 'P&L structure, definitions, and how to read NeoNexus financials.',
    lastUpdated: '2025-11-01',
    version: '1.4',
    tags: ['P&L', 'income-statement', 'profit', 'loss'],
    content: `# Profit & Loss Overview

## What is the P&L?

The Profit & Loss statement (also called Income Statement) shows revenue earned and expenses incurred over a period, resulting in either a net profit or net loss.

## NeoNexus P&L Structure

### Revenue
- SaaS Subscription Revenue
- Professional Services Revenue
- Consulting Retainer Revenue
- **Total Revenue**

### Cost of Revenue (COR / COGS)
Direct costs tied to delivering revenue:
- Hosting and infrastructure
- Third-party API/software costs
- Contractor delivery costs
- **Total COR**
- **Gross Profit = Revenue − COR**
- **Gross Margin % = (Gross Profit ÷ Revenue) × 100**

### Operating Expenses (OpEx)
- **Sales & Marketing:** Advertising, sales team salaries, commissions, tools
- **Research & Development:** Product team salaries, development tools
- **General & Administrative (G&A):** Executive salaries, legal, accounting, HR, office
- **Total Operating Expenses**

### Operating Income
**EBITDA = Gross Profit − OpEx** (before interest, taxes, depreciation, amortization)

### Below the Line
- Interest income / expense
- Depreciation and amortization
- Income tax provision

### Net Income
**Net Income = Revenue − Total Expenses**

## How to Read the P&L

**Green flag:** Gross margin above 60% (SaaS standard), growing revenue, controlled OpEx
**Yellow flag:** Gross margin declining, OpEx growing faster than revenue
**Red flag:** Negative gross margin, accelerating losses without growth acceleration

## Actuals vs. Budget

Every line on the P&L is compared to the approved annual budget. Variances are investigated monthly. Department heads are accountable for their budget lines.

## Distribution

P&L is distributed to department heads monthly after the close. Full P&L is shared with board quarterly.`,
  },

  // ─── HIRING ────────────────────────────────────────────────────────────────
  {
    id: 'recruitment-process',
    title: 'Recruitment Process Guide',
    department: 'hiring',
    category: 'Process',
    description: 'End-to-end recruiting process from job opening to offer acceptance.',
    lastUpdated: '2025-10-01',
    version: '2.1',
    tags: ['recruiting', 'hiring', 'process', 'candidates'],
    content: `# Recruitment Process Guide

## Process Overview

NeoNexus follows a structured, repeatable recruitment process that ensures every hire is evaluated fairly and thoroughly against consistent criteria.

## Stage 1: Role Definition (Week 0)
- Hiring manager submits headcount request to HR
- Define: responsibilities, requirements, success metrics, compensation band
- Get sign-off from department head and finance (budget confirmation)
- Write or update job description (see Job Description Templates)
- Post to approved channels

## Stage 2: Sourcing (Weeks 1-2)
- Post on: LinkedIn, company careers page, relevant job boards
- Activate employee referral network (announce internally)
- Outbound sourcing for senior roles (LinkedIn Recruiter, sourcing tools)
- Agency engagement for hard-to-fill roles only (with CFO approval)

## Stage 3: Screening (Weeks 2-3)
- Resume review: HR screens against minimum requirements
- Top 15-20% advance to phone screen
- Phone/video screen: 30 minutes, HR + hiring manager criteria
- Score using standard scoring rubric
- Top 5-7 candidates advance to interviews

## Stage 4: Interview Process

**Round 1 — Hiring Manager Interview (45 min)**
- Background, motivation, role fit
- Key skills assessment

**Round 2 — Technical/Skills Assessment (60-90 min)**
- Role-specific task or case study
- Evaluated by 2 interviewers independently

**Round 3 — Team Interview (30 min each)**
- 2-3 team members the candidate will work with
- Culture fit and collaboration style

**Round 4 — Leadership Interview (30 min)**
- VP or department head
- Strategic alignment, growth potential

## Stage 5: Decision and Offer (Week 4)
- Debrief meeting within 24 hours of final interview
- Scoring reviewed; consensus decision reached
- References checked (2 minimum for final candidate)
- Verbal offer extended by hiring manager
- Written offer sent within 24 hours of verbal acceptance
- Offer deadline: 5 business days

## Time-to-Hire Targets
| Role Level | Target                |
|------------|-----------------------|
| Junior      | 3-4 weeks            |
| Mid-Level   | 4-5 weeks            |
| Senior      | 5-7 weeks            |
| VP+         | 8-12 weeks           |`,
  },
  {
    id: 'interview-question-bank',
    title: 'Interview Question Bank',
    department: 'hiring',
    category: 'Interviewing',
    description: 'Curated behavioral, situational, and technical questions by role and competency.',
    lastUpdated: '2025-10-15',
    version: '1.8',
    tags: ['interview', 'questions', 'behavioral', 'hiring'],
    content: `# Interview Question Bank

## Interview Guidelines

All interviews use structured questions from this bank. Interviewers should select 4-6 questions per interview, ensure coverage of key competencies, and score responses using the standard rubric before the debrief.

Use the STAR method for behavioral questions: Situation, Task, Action, Result.

---

## Universal Competency Questions

### Problem Solving
- "Tell me about a complex problem you solved that required data and creativity to figure out."
- "Describe a time when your first approach to a problem didn't work. How did you adapt?"
- "Walk me through how you approach a problem you've never encountered before."

### Communication
- "Tell me about a time you had to explain a complex idea to a non-technical audience."
- "Describe a situation where miscommunication caused a problem. How did you resolve it?"
- "Give me an example of feedback you gave that was difficult to deliver."

### Ownership & Accountability
- "Tell me about a project where something went wrong and you were responsible. What happened?"
- "Describe a time you took on a challenge that was outside your job description."
- "When have you set a goal and not hit it? What did you do?"

### Collaboration
- "Tell me about a time you worked with someone whose style was very different from yours."
- "Describe a situation where you disagreed with a team decision. What did you do?"

### Adaptability
- "Tell me about a time when priorities changed suddenly. How did you handle it?"
- "Describe a situation where you had to learn something new very quickly."

---

## Role-Specific Questions

### Operations
- "How do you prioritize when everything feels urgent?"
- "Describe a process you built from scratch. How did you approach it?"

### Finance
- "How do you ensure accuracy in financial reporting under tight deadlines?"
- "Tell me about a time you identified a financial risk before it became a problem."

### Content
- "Tell me about a piece of content that underperformed. What did you learn?"
- "How do you maintain brand consistency across multiple content types?"

### Hiring
- "Describe your approach to sourcing candidates for a hard-to-fill role."
- "Tell me about a hire that didn't work out. What would you do differently?"

---

## Questions Candidates Ask
Encourage candidates to ask questions. Red flags: no questions, only questions about salary/vacation in early rounds.`,
  },
  {
    id: 'offer-letter-template',
    title: 'Offer Letter Template',
    department: 'hiring',
    category: 'Templates',
    description: 'Standard employment offer letter template with all required sections.',
    lastUpdated: '2025-09-01',
    version: '1.3',
    tags: ['offer-letter', 'hiring', 'template', 'employment'],
    content: `# Offer Letter Template

---

[Date]

[Candidate Full Name]
[Address / Email]

**Re: Offer of Employment — [Position Title]**

Dear [Candidate First Name],

We are excited to extend this offer of employment with **NeoNexus** for the position of **[Position Title]**, reporting to **[Manager Name/Title]**, in the **[Department]** department. This offer is contingent upon completion of a background check and verification of work authorization.

**Start Date:**
We propose a start date of **[Date]**. Please confirm or propose an alternative if needed.

**Compensation:**
Your base salary will be **$[Amount] per year**, paid [bi-weekly/semi-monthly], beginning [first pay date]. This position is [Exempt / Non-Exempt] from overtime under the Fair Labor Standards Act.

**Bonus:**
You will be eligible for an annual performance bonus of up to **[X]%** of your base salary, subject to company performance and individual performance criteria as determined by management.

**Equity (if applicable):**
You will be granted options to purchase **[X] shares** of common stock at a strike price of $[X] per share, subject to the terms of the Company's equity incentive plan, including a 4-year vesting schedule with a 1-year cliff.

**Benefits:**
You will be eligible to participate in NeoNexus's benefits programs, including health, dental, vision, 401(k) with company match, and PTO, as described in the Employee Handbook.

**At-Will Employment:**
Your employment with NeoNexus is at-will, meaning either you or the Company may terminate the employment relationship at any time, for any reason, with or without notice, subject to applicable law.

**Confidentiality:**
As a condition of employment, you will be required to sign a Confidentiality and Proprietary Information Agreement on or before your first day.

To accept this offer, please sign and return this letter by **[Deadline Date]**.

We look forward to welcoming you to the NeoNexus team.

Sincerely,

[HR Name / Hiring Manager Name]
[Title]
NeoNexus

---

**I accept the offer of employment on the terms stated above.**

Signature: _____________________________ Date: __________
Printed Name: __________________________`,
  },
  {
    id: 'background-check-policy',
    title: 'Background Check Policy',
    department: 'hiring',
    category: 'Compliance',
    description: 'Requirements and procedures for pre-employment background screening.',
    lastUpdated: '2025-07-01',
    version: '1.2',
    tags: ['background-check', 'compliance', 'hiring', 'screening'],
    content: `# Background Check Policy

## Purpose

Pre-employment background checks protect NeoNexus, its employees, and its clients by verifying candidate information and identifying any significant risk factors before employment begins.

## Scope

Background checks are required for:
- All full-time employees (all levels)
- Part-time employees working more than 20 hours/week
- Contractors with access to sensitive systems, financial data, or client information
- Contractors in customer-facing roles

## What is Checked

**Standard Check (All Employees):**
- Criminal history (federal, state, county — 7 years)
- Identity verification (SSN trace)
- Employment verification (last 5 years)
- Education verification (highest degree claimed)

**Enhanced Check (Finance, IT, Senior Roles):**
All standard checks plus:
- Credit report (with candidate consent)
- Professional license verification (if applicable)

**International Candidates:**
Background checks conducted in all countries of residence (last 7 years) through our background check provider.

## Process

1. Offer extended contingent on background check
2. HR sends electronic consent form to candidate within 24 hours of offer acceptance
3. Candidate completes and submits consent
4. Background check provider initiates screening
5. Results returned within 3-7 business days
6. HR reviews results

## Reviewing Results

All background check results are reviewed by HR, not the hiring manager. This protects against bias and maintains confidentiality.

**Clear:** No issues found. Employment proceeds.
**Review Required:** Issue found that requires evaluation. HR + legal counsel review before decision.
**Automatic Disqualification:** Conviction directly relevant to job duties (fraud for finance roles, violent crimes for client-facing roles). Falsification of application always disqualifies.

## Candidate Rights

Candidates are entitled to a copy of their background check report. Before taking adverse action, NeoNexus provides the candidate with the report and a reasonable time to dispute inaccuracies, per FCRA requirements.`,
  },
  {
    id: 'candidate-evaluation-rubric',
    title: 'Candidate Evaluation Rubric',
    department: 'hiring',
    category: 'Interviewing',
    description: 'Standardized scoring rubric for evaluating candidates across all roles.',
    lastUpdated: '2025-10-01',
    version: '1.5',
    tags: ['evaluation', 'rubric', 'scoring', 'interviews'],
    content: `# Candidate Evaluation Rubric

## Purpose

Structured evaluation reduces bias and improves hiring quality. Every interviewer completes this rubric independently within 2 hours of their interview — before discussing with others.

## Scoring Scale

**4 — Strong Yes:** Exceptional evidence of competency. Raises the bar.
**3 — Yes:** Solid evidence of competency. Meets expectations.
**2 — Lean No:** Some evidence but gaps remain. Needs development.
**1 — No:** No evidence or evidence of incompetency. Do not hire.

## Universal Evaluation Criteria

| Competency              | Score (1-4) | Evidence / Notes |
|-------------------------|-------------|------------------|
| Problem-solving ability |             |                  |
| Communication clarity   |             |                  |
| Ownership mindset       |             |                  |
| Learning agility        |             |                  |
| Collaboration style     |             |                  |
| Mission alignment       |             |                  |
| **Average Score**       |             |                  |

## Role-Specific Criteria

Add 2-4 role-specific criteria per interview. Examples:

**Operations:**
- Process design thinking
- Prioritization under pressure

**Finance:**
- Financial modeling / analytical rigor
- Attention to detail

**Content:**
- Writing quality (if sample reviewed)
- Creative ideation

**Hiring:**
- Candidate experience focus
- Pipeline management skills

## Overall Assessment

**Hire Recommendation:** [ ] Strong Yes / [ ] Yes / [ ] Lean No / [ ] No

**Top Strengths (2-3 specific observations):**
1.
2.
3.

**Top Concerns (if any):**
1.
2.

**Would this candidate thrive at NeoNexus?** (brief narrative)

## Debrief Process

1. All interviewers submit rubrics before debrief
2. Hiring manager reads all rubrics before meeting
3. Debrief: each interviewer shares score and top evidence
4. Disagreements discussed with evidence, not impressions
5. Hiring manager makes final call; documents reasoning`,
  },
  {
    id: 'headcount-planning',
    title: 'Headcount Planning Guide',
    department: 'hiring',
    category: 'Planning',
    description: 'Process for planning and approving new headcount requests.',
    lastUpdated: '2025-10-20',
    version: '1.3',
    tags: ['headcount', 'planning', 'hiring', 'budget'],
    content: `# Headcount Planning Guide

## Overview

Headcount is the single largest cost in any knowledge-based organization. Every new hire must be justified by a clear business need, funded in the budget, and approved by the right stakeholders.

## Headcount Planning Cycle

**Annual Plan:**
- Q3: Department heads submit headcount plans for following year
- October: Finance models the cost impact
- November: Leadership prioritizes and approves the annual plan
- December: Approved headcount enters the budget

**In-Year Requests:**
- Backfills (replacing departures): CFO + department head approval
- New net headcount: CFO + CEO approval
- Contract-to-hire conversions: Hiring manager + HR

## Headcount Request Form

For each requested role, complete:

**Role Justification:**
- What business problem does this role solve?
- What happens if we don't hire for this role?
- Why now rather than later?

**Role Details:**
- Title and level
- Department
- Manager
- Start date target
- Full-time / Part-time / Contract

**Financial Impact:**
- Estimated total compensation (salary + bonus + benefits = ~1.25× base)
- One-time costs (recruiting, equipment, onboarding)
- Revenue or efficiency impact (how does this hire pay for itself?)

**Capacity Analysis:**
- Current team load (% utilization)
- Projected load with vs. without this hire

## Approval Matrix

| Headcount Type        | Required Approvals              |
|-----------------------|---------------------------------|
| Backfill (budgeted)   | Department Head + HR            |
| New (budgeted)        | Department Head + CFO           |
| New (unbudgeted)      | Department Head + CFO + CEO     |
| Contract extension    | Department Head + Finance       |

## Headcount Tracker

All approved headcount is tracked in the company headcount tracker, maintained by HR. The tracker shows:
- Approved roles, open roles, filled roles
- Monthly headcount cost actual vs. plan
- Attrition rate by department`,
  },
  {
    id: 'employer-branding-guide',
    title: 'Employer Branding Guide',
    department: 'hiring',
    category: 'Branding',
    description: 'How NeoNexus presents itself as an employer — EVP, messaging, and channels.',
    lastUpdated: '2025-10-01',
    version: '1.2',
    tags: ['employer-brand', 'EVP', 'talent-marketing', 'recruiting'],
    content: `# Employer Branding Guide

## What is Employer Branding?

Employer branding is how current and prospective employees perceive NeoNexus as a place to work. A strong employer brand reduces time-to-hire, improves candidate quality, and decreases turnover — because people join for the right reasons and stay longer.

## Employee Value Proposition (EVP)

Our EVP — the promise we make to employees — is:

**"At NeoNexus, you'll do the most meaningful work of your career, on a team of people who take execution seriously and take each other seriously too."**

This is built on four pillars:

**Impact.** Every person here works on things that matter. No busy work, no bureaucracy for its own sake.

**Craft.** We hold ourselves to a high standard. We care about the quality of our work and the quality of our systems.

**Autonomy.** We trust people to own their domains. You'll have agency, flexibility, and the resources you need.

**Growth.** We invest in people. Training budget, mentorship, meaningful promotions, and honest feedback.

## Messaging by Audience

**Engineers:** "Systems-level thinking, real-world impact, no politics."
**Operators/COOs:** "The most well-run company you've ever worked at — and the one that teaches you how."
**Creative professionals:** "A brand with personality and a team that cares about the work."
**Finance professionals:** "Rigorous, well-run, and growing fast."

## Employer Brand Channels

**LinkedIn:** Company page with employee spotlights, culture posts, behind-the-scenes
**Careers Page:** Clear, honest job descriptions; team photos; values content
**Glassdoor:** Respond to all reviews (positive and negative) within 2 weeks
**Employee Advocacy:** Encourage (never require) team members to share their experience

## Content Types for Employer Brand

- Team member spotlights ("Day in the life")
- Behind-the-scenes culture moments
- "How we work" frameworks and process posts
- Benefits and perks highlights
- Company milestones and achievements`,
  },
];

export function getDocumentById(id: string): Document | undefined {
  return documents.find((d) => d.id === id);
}

export function getDocumentsByDepartment(department: Department): Document[] {
  return documents.filter((d) => d.department === department);
}

export function searchDocuments(query: string): Document[] {
  const q = query.toLowerCase();
  return documents.filter(
    (d) =>
      d.title.toLowerCase().includes(q) ||
      d.description.toLowerCase().includes(q) ||
      d.tags.some((t) => t.toLowerCase().includes(q)) ||
      d.category.toLowerCase().includes(q)
  );
}
