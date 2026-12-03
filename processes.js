const processes = [
  {
    id: 'website', name: 'Website delivery', title: 'From brief to website preview', status: 'Established process · Example map',
    summary: 'Turn a business brief into a reviewable website with clear handoffs for content, design, and approval.',
    steps: [
      { id: 'brief', title: 'Define the brief', role: 'Project lead', task: 'Identify the audience, the action the website should drive, and the material the business can provide.', why: 'The team can agree on what the preview needs to prove before build work starts.', output: 'A short brief with audience, goals, source assets, and open questions.', skills: 'Discovery, scope definition, content planning' },
      { id: 'assemble', title: 'Assemble the preview', role: 'Design and build', task: 'Choose a suitable starting layout and tailor the pages, copy, and imagery to the brief.', why: 'A reviewable preview lets the business respond to a real design while changes are still straightforward.', output: 'A website preview and a short list of content decisions to review.', skills: 'Web design, content adaptation, reusable templates' },
      { id: 'review', title: 'Review the visitor journey', role: 'Independent review', task: 'Walk through the pages as a visitor and check how someone finds the offer and takes the next step.', why: 'A second set of eyes catches gaps that can be easy to miss during the build.', output: 'A review decision with any changes needed before release.', skills: 'Usability review, responsive layout, quality assurance' },
      { id: 'handoff', title: 'Approve and hand off', role: 'Project lead and owner', task: 'Confirm the approved preview and identify who owns the next change or publishing decision.', why: 'Everyone can refer back to the same approved version and understand what happens next.', output: 'The approved preview and a clear next action.', skills: 'Release coordination, client communication, version tracking' }
    ]
  },
  {
    id: 'sales', name: 'Sales and CRM', title: 'From a sales call to the next action', status: 'Established process · Example map',
    summary: 'Keep the conversation, the decision, and the follow-up together so the next call starts with context.',
    steps: [
      { id: 'prepare', title: 'Prepare for the call', role: 'Sales team', task: 'Review the account summary, recent activity, and any open next action.', why: 'Relevant context gives the caller a clearer reason to reach out and better questions to ask.', output: 'A prepared call record with a clear objective.', skills: 'Account research, CRM navigation, call preparation' },
      { id: 'capture', title: 'Record the outcome', role: 'Sales team', task: 'Capture the decision, the level of interest, and any commitment made during the conversation.', why: 'A consistent record makes the next step visible to whoever takes over.', output: 'A concise recap and an interest level confirmed by the caller.', skills: 'Call recap, sales qualification, activity tracking' },
      { id: 'schedule', title: 'Set the follow-up', role: 'Sales team with CRM support', task: 'Choose the next action, assign an owner, and set a date when the opportunity calls for one.', why: 'A specific task gives the owner something they can act on and check off.', output: 'A dated follow-up or a recorded decision to close the opportunity.', skills: 'Task routing, follow-up planning, CRM operations' },
      { id: 'resume', title: 'Pick up the relationship', role: 'Follow-up owner', task: 'Open the task when due, read the recap, and decide how to proceed.', why: 'The next conversation can build on the last one even when ownership changes.', output: 'An updated record and a new next action where appropriate.', skills: 'Pipeline management, ownership handoffs, relationship management' }
    ]
  },
  {
    id: 'intake', name: 'Lead intake', title: 'Route a new inquiry', status: 'Workflow demo · Fictional data',
    summary: 'Collect the essentials, triage the inquiry, and give the right person a usable record.',
    steps: [
      { id: 'receive', title: 'Capture the inquiry', role: 'Intake form', task: 'Collect the request, the source, and the minimum fields the team needs to respond.', why: 'A consistent intake makes it possible to compare and route requests from different sources.', output: 'A structured inquiry with its source.', skills: 'Form design, data modeling, source attribution' },
      { id: 'check', title: 'Check the submission', role: 'Workflow', task: 'Check required fields and identify possible duplicates before routing.', why: 'The queue stays usable when incomplete or repeated entries are easy to spot.', output: 'A validated record or a review item that explains what needs attention.', skills: 'Validation, deduplication, n8n' },
      { id: 'route', title: 'Suggest the next step', role: 'Workflow', task: 'Use the request type and available context to suggest an owner and priority.', why: 'The team can see where to start when multiple inquiries arrive together.', output: 'A proposed owner, priority, and reason for the suggestion.', skills: 'Routing rules, workflow design, n8n' },
      { id: 'confirm', title: 'Confirm the handoff', role: 'Intake owner', task: 'Review the suggestion and decide whether to follow up, ask a question, or route elsewhere.', why: 'The owner can account for details that are hard to capture in a form.', output: 'An accepted next step with a named owner.', skills: 'Exception handling, human review, service operations' }
    ]
  },
  {
    id: 'dashboard', name: 'Client dashboard', title: 'See where clients came from and what comes next', status: 'Dashboard and portal · Design example',
    summary: 'Give a business owner one place to review lead sources, interest levels, and upcoming follow-ups.',
    steps: [
      { id: 'source', title: 'Track lead sources', role: 'Data and reporting', task: 'Group inquiries by source, such as the website, a referral, or a phone call.', why: 'The owner can see which channels bring in opportunities and where attribution is missing.', output: 'A source breakdown with a drill-down into the underlying records.', skills: 'Source attribution, reporting, dashboard design' },
      { id: 'interest', title: 'Review interest levels', role: 'Business owner', task: 'Review the activity and record the interest level using a consistent set of choices.', why: 'The owner can identify which people are ready for a follow-up and which need more information.', output: 'A lead record with an interest level and recent context.', skills: 'Qualification, CRM data modeling, table and detail views' },
      { id: 'follow-up', title: 'Set the next follow-up', role: 'Business owner', task: 'Give the follow-up a date and a clear action, such as sending information or scheduling a call.', why: 'An interest signal becomes an action the owner can find again when it matters.', output: 'An item in the follow-up queue with a due date and purpose.', skills: 'Task design, follow-up scheduling, queue design' },
      { id: 'portal', title: 'Open the owner portal', role: 'Portal experience', task: 'Give the owner a focused place to open their overview, leads, and follow-ups.', why: 'A portal brings the records and everyday actions together in a view built around the owner’s work.', output: 'An owner-facing view that can be scoped to the records and actions their account is allowed to access.', skills: 'Portal design, information architecture, access design' }
    ],
    layouts: [{ path: 'lead-dashboard.png', name: 'Dashboard overview' }, { path: 'owner-portal.png', name: 'Owner portal and follow-ups' }]
  }
];
