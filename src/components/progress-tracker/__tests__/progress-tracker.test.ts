import { fixture, assert } from '@open-wc/testing';
import { html } from 'lit/static-html.js';
import { describe, expect, it } from 'vitest';
import ProgressTracker from '@/components/progress-tracker/progress-tracker';

describe('lh-progress-tracker', () => {
  it('should be defined', () => {
    const el = document.createElement('lh-progress-tracker');

    assert.instanceOf(el, ProgressTracker);
  });

  it('should render with default values', async () => {
    const el = await fixture<ProgressTracker>(html`
      <lh-progress-tracker></lh-progress-tracker>
    `);

    assert.shadowDom.equal(
      el,
      `
      <ol class="lh-progress-tracker lh-progress-tracker--alignment-center" aria-label="progress tracker">
        <div class="lh-progress-tracker__step-container">
          <li class="lh-progress-tracker__step lh-progress-tracker--incomplete" aria-label="step 1" aria-current="false">
            <span aria-hidden="true">1</span>
          </li>
        </div>
        <li aria-hidden="true" class="lh-progress-tracker__connector-wrapper">
          <div class="lh-progress-tracker__connector lh-progress-tracker--incomplete"></div>
        </li>
        <div class="lh-progress-tracker__step-container">
          <li class="lh-progress-tracker__step lh-progress-tracker--incomplete" aria-label="step 2" aria-current="false">
            <span aria-hidden="true">2</span>
          </li>
        </div>
      </ol>
      `,
    );
  });

  describe('details prop: ', async () => {
    const details = [
      { title: 'Step 1 Title', description: 'Step 1 Description' },
      { title: 'Step 2 Title', description: 'Step 2 Description' },
    ];
    const correctNumOfSteps = 2;
    const incorrectNumOfSteps = 3;

    it('should display each detail if they equal the number of steps', async () => {
      const el = await fixture<ProgressTracker>(html`
        <lh-progress-tracker .details=${details} .steps="${correctNumOfSteps}"></lh-progress-tracker>
      `);
      const titles = el.shadowRoot.querySelectorAll('.lh-progress-tracker__title');
      const descriptions = el.shadowRoot.querySelectorAll('.lh-progress-tracker__description');

      expect(titles[0].textContent).toContain(`Step 1 Title`);
      expect(descriptions[0].textContent).toContain(`Step 1 Description`);
    });

    it('should NOT display each detail if they DO NOT equal the number of steps', async () => {
      const el = await fixture<ProgressTracker>(html`
        <lh-progress-tracker .details=${details} .steps="${incorrectNumOfSteps}"></lh-progress-tracker>
      `);
      const titles = el.shadowRoot.querySelectorAll('.lh-progress-tracker__title');
      const descriptions = el.shadowRoot.querySelectorAll('.lh-progress-tracker__description');

      expect(titles.length).toBe(0);
      expect(descriptions.length).toBe(0);
    });
  })

  describe('alignment prop: ', async () => {
    const realAlignment = 'left';
    const fakeAlignment = 'diagonal';

    it('should add correct class, if alignment exists', async () => {
      const el = await fixture<ProgressTracker>(html`
        <lh-progress-tracker alignment="${realAlignment}"></lh-progress-tracker>
      `);
      const progressTrackerEl = el.shadowRoot.querySelector('ol');

      expect(progressTrackerEl.className).toContain(`lh-progress-tracker--alignment-${realAlignment}`);
    });

    it('should not add class, if alignment does not exist', async () => {
      const el = await fixture<ProgressTracker>(html`
        <lh-progress-tracker alignment="${fakeAlignment}"></lh-progress-tracker>
      `);
      const progressTrackerEl = el.shadowRoot.querySelector('ol');

      expect(progressTrackerEl.className).not.toContain(`lh-progress-tracker--alignment-${fakeAlignment}`);
    });
  });

  describe('steps prop: ', async () => {
    const correctNumOfSteps = 5;
    const correctNumOfConnectors = 4;
    const incorrectNumOfSteps = 0;
    const incorrectNumOfConnectors = 0;

    it('should render with correct number of steps', async () => {
      const el = await fixture<ProgressTracker>(html`
        <lh-progress-tracker steps="${correctNumOfSteps}"></lh-progress-tracker>
      `);
      const progressTrackerSteps = el.shadowRoot.querySelectorAll('li.lh-progress-tracker__step');
      const progressTrackerConnectors = el.shadowRoot.querySelectorAll('li.lh-progress-tracker__connector-wrapper');

      expect(progressTrackerSteps.length).toEqual(correctNumOfSteps);
      expect(progressTrackerConnectors.length).toEqual(correctNumOfConnectors);
    });

    it('should render with at least two steps, if steps value is incorrect', async () => {
      const el = await fixture<ProgressTracker>(html`
        <lh-progress-tracker steps="${incorrectNumOfSteps}"></lh-progress-tracker>
      `);
      const progressTrackerSteps = el.shadowRoot.querySelectorAll('li.lh-progress-tracker__step');
      const progressTrackerConnectors = el.shadowRoot.querySelectorAll('li.lh-progress-tracker__connector-wrapper');

      expect(progressTrackerSteps.length).not.equal(incorrectNumOfSteps);
      expect(progressTrackerConnectors.length).not.equal(incorrectNumOfConnectors);
      expect(progressTrackerSteps.length).toEqual(2);
      expect(progressTrackerConnectors.length).toEqual(1);
    });
  });

  describe('active-step prop: ', async () => {
    const steps = 5;
    const correctActiveStep = steps - 1;
    const incorrectActiveStep = steps + 1;

    it('should render with no active steps, if steps exists and has value of zero', async () => {
      const el = await fixture<ProgressTracker>(html`
        <lh-progress-tracker steps="${steps}" active-step="0"></lh-progress-tracker>
      `);
      const progressTrackerSteps = el.shadowRoot.querySelectorAll('li.lh-progress-tracker__step');

      progressTrackerSteps.forEach((value) => {
        expect(value.className).not.toContain('lh-progress-tracker--active-step');
      });
    });

    it('should render with an appropriate active step, if steps exists', async () => {
      const el = await fixture<ProgressTracker>(html`
        <lh-progress-tracker steps="${steps}" active-step="${correctActiveStep}"></lh-progress-tracker>
      `);
      const progressTrackerSteps = el.shadowRoot.querySelectorAll('li.lh-progress-tracker__step');

      progressTrackerSteps.forEach((value, key) => {
        if (key + 1 === correctActiveStep) {
          expect(value.className).toContain('lh-progress-tracker--active-step');
        } else {
          expect(value.className).not.toContain('lh-progress-tracker--active-step');
        }
      });
    });

    it('should not have active step, if active-step value is greater than steps value', async () => {
      const el = await fixture<ProgressTracker>(html`
        <lh-progress-tracker steps="${steps}" active-step="${incorrectActiveStep}"></lh-progress-tracker>
      `);
      const progressTrackerSteps = el.shadowRoot.querySelectorAll('li.lh-progress-tracker__step');

      progressTrackerSteps.forEach((value) => {
        expect(value.className).not.toContain('lh-progress-tracker--active-step');
      });
    });
  });

  describe('complete prop: ', async () => {
    const steps = 5;

    it('should render all steps and connectors as complete, if complete value is true even when active-step is not defined', async () => {
      const el = await fixture<ProgressTracker>(html`
        <lh-progress-tracker steps="${steps}" complete></lh-progress-tracker>
      `);
      const progressTrackerSteps = el.shadowRoot.querySelectorAll('li.lh-progress-tracker__step');
      const progressTrackerConnectors = el.shadowRoot.querySelectorAll('li.lh-progress-tracker__connector');

      progressTrackerSteps.forEach((value) => {
        expect(value.className).toContain('lh-progress-tracker__step lh-progress-tracker--complete');
      });

      progressTrackerConnectors.forEach((value) => {
        expect(value.className).toContain('lh-progress-tracker__step lh-progress-tracker--complete');
      });
    });

    it('should render all steps and connectors as complete, if complete value is true and active-step is defined', async () => {
      const el = await fixture<ProgressTracker>(html`
        <lh-progress-tracker steps="${steps}" active-step="3" complete></lh-progress-tracker>
      `);
      const progressTrackerConnectors = el.shadowRoot.querySelectorAll('li.lh-progress-tracker__connector');

      progressTrackerConnectors.forEach((value) => {
        expect(value.className).toContain('lh-progress-tracker__step lh-progress-tracker--complete');
      });
    });
  });

  describe('icons prop: ', async () => {
    it('should display icons when icons array is provided', async () => {
      const icons = [
        'test1.png',
        'test2.png',
        'test3.png',
      ];
      const el = await fixture<ProgressTracker>(html`
        <lh-progress-tracker steps="3" .icons=${icons}></lh-progress-tracker>
      `);
      const progressTrackerSteps = el.shadowRoot.querySelectorAll('li.lh-progress-tracker__step');

      expect(progressTrackerSteps.length).toBe(3);

      const firstStepImg = progressTrackerSteps[0].querySelector('img');
      const secondStepImg = progressTrackerSteps[1].querySelector('img');

      expect(firstStepImg).toBeTruthy();
      expect(secondStepImg).toBeTruthy();
    });

    it('should render default numerals when icons array is empty', async () => {
      const el = await fixture<ProgressTracker>(html`
        <lh-progress-tracker steps="3"></lh-progress-tracker>
      `);
      const progressTrackerSteps = el.shadowRoot.querySelectorAll('li.lh-progress-tracker__step');

      expect(progressTrackerSteps.length).toBe(3);

      const firstStepSpan = progressTrackerSteps[0].querySelector('span');
      const secondStepSpan = progressTrackerSteps[1].querySelector('span');

      expect(firstStepSpan?.textContent?.trim()).toBe('1');
      expect(secondStepSpan?.textContent?.trim()).toBe('2');
    });
  });

  describe('step click interaction: ', async () => {
    it('should complete active step and increment activeStep when clicked', async () => {
      const el = await fixture<ProgressTracker>(html`
        <lh-progress-tracker steps="3" active-step="1"></lh-progress-tracker>
      `);
      const progressTrackerSteps = el.shadowRoot.querySelectorAll('li.lh-progress-tracker__step');
      const activeStep = progressTrackerSteps[0] as HTMLLIElement;

      expect(el.activeStep).toBe(1);
      expect(activeStep.className).toContain('lh-progress-tracker--active-step');

      activeStep.click();
      await el.updateComplete;

      expect(el.activeStep).toBe(2);
      expect(activeStep.className).toContain('lh-progress-tracker--complete');
      expect(activeStep.className).not.toContain('lh-progress-tracker--active-step');
    });

    it('should not do anything when clicking a non-active step', async () => {
      const el = await fixture<ProgressTracker>(html`
        <lh-progress-tracker steps="3" active-step="1"></lh-progress-tracker>
      `);
      const progressTrackerSteps = el.shadowRoot.querySelectorAll('li.lh-progress-tracker__step');
      const secondStep = progressTrackerSteps[1] as HTMLLIElement;

      expect(el.activeStep).toBe(1);
      expect(secondStep.className).toContain('lh-progress-tracker--incomplete');

      secondStep.click();
      await el.updateComplete;

      expect(el.activeStep).toBe(1);
      expect(secondStep.className).toContain('lh-progress-tracker--incomplete');
    });
  });
});
