const byId = (id) => document.getElementById(id);
const projectLinks = new Map();
const next = byId('next');

for (const process of processes) {
  const link = document.createElement('a');
  link.className = 'project';
  link.href = `#${process.id}`;
  link.append(process.name, makeArrow());
  byId('projects').append(link);
  projectLinks.set(process.id, link);
}

function makeArrow() {
  const arrow = document.createElement('span');
  arrow.className = 'arrow';
  arrow.setAttribute('aria-hidden', 'true');
  arrow.textContent = '↗';
  return arrow;
}

function render() {
  const [processId, stepId] = location.hash.slice(1).split('/');
  const process = processes.find(({ id }) => id === processId) ?? processes[0];
  const activeStep = process.steps.find(({ id }) => id === stepId) ?? process.steps[0];
  const activeIndex = process.steps.indexOf(activeStep);
  const existingStepLinks = byId('steps').querySelectorAll('.step');
  const focusedIndex = Array.from(existingStepLinks).indexOf(document.activeElement);

  for (const [id, link] of projectLinks) {
    if (id === process.id) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }

  byId('process-title').textContent = process.title;
  byId('process-status').textContent = process.status;
  byId('process-summary').textContent = process.summary;
  const steps = process.steps.map((step, index) => {
    const item = document.createElement('li');
    const link = document.createElement('a');
    const number = document.createElement('span');
    link.className = 'step';
    link.href = `#${process.id}/${step.id}`;
    if (step === activeStep) link.setAttribute('aria-current', 'step');
    number.className = 'step-index';
    number.textContent = String(index + 1).padStart(2, '0');
    link.append(number, step.title, makeArrow());
    item.append(link);
    return item;
  });
  byId('steps').replaceChildren(...steps);
  if (focusedIndex >= 0) steps[focusedIndex]?.firstChild.focus({ preventScroll: true });

  byId('step-role').textContent = activeStep.role;
  byId('step-title').textContent = activeStep.title;
  byId('step-task').textContent = activeStep.task;
  byId('step-why').textContent = activeStep.why;
  byId('step-output').textContent = activeStep.output;
  byId('step-skills').textContent = activeStep.skills;

  const nextStep = process.steps[activeIndex + 1];
  if (!nextStep && document.activeElement === next) steps[activeIndex].firstChild.focus({ preventScroll: true });
  next.hidden = !nextStep;
  next.onclick = nextStep ? () => { location.hash = `${process.id}/${nextStep.id}`; } : null;

  const layouts = (process.layouts ?? []).map(({ path, name }) => {
    const link = document.createElement('a');
    link.href = path;
    link.textContent = name;
    return link;
  });
  byId('layouts').replaceChildren(...layouts);
  byId('layouts').hidden = layouts.length === 0;
}

byId('steps').addEventListener('click', (event) => {
  if (event.target.closest('.step') && matchMedia('(max-width: 700px)').matches && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    byId('detail').scrollIntoView({ block: 'start' });
  }
});

window.addEventListener('hashchange', render);
render();
