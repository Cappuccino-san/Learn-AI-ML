import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  MODULE_ROUTES,
  architectureData,
  buildGlobalSearchIndex,
  careerData,
  cloudMatrixData,
  finetuningData,
  globalSearchItems,
  philosophyData,
  portfolioData,
} from '../src/data/index';

describe('Curriculum routes & philosophy metadata', () => {
  it('defines 6 unique curriculum routes covering all application pages', () => {
    assert.equal(MODULE_ROUTES.length, 6);
    const routes = MODULE_ROUTES.map((m) => m.route);
    assert.deepEqual(routes, [
      '/',
      '/roadmap',
      '/architecture',
      '/fine-tuning',
      '/cloud',
      '/portfolio',
    ]);
    assert.equal(new Set(MODULE_ROUTES.map((m) => m.id)).size, 6);
  });

  it('documents all 5 curriculum repository modules', () => {
    assert.equal(philosophyData.repoStructure.length, 5);
    const paths = philosophyData.repoStructure.map((r) => r.path);
    assert.deepEqual(paths, [
      '01-foundations/',
      '02-system-architecture/',
      '03-model-adaptation/',
      '04-cloud-infrastructure/',
      '05-career-and-projects/',
    ]);
  });
});

describe('Career, architecture, and portfolio invariants', () => {
  it('maintains 4 skills pyramid tiers and 8 career roles', () => {
    assert.equal(careerData.skillsPyramid.length, 4);
    assert.equal(careerData.careerRoles.length, 8);
    assert.ok(careerData.certifications.length >= 3);
  });

  it('maintains 6 production architecture layers and 4 RAG hard problems', () => {
    assert.equal(architectureData.layers.length, 6);
    assert.equal(architectureData.ragHardProblems.length, 4);
    assert.ok(architectureData.agentReliability.pillars.length >= 3);
  });

  it('maintains 5 career milestones, 6 portfolio projects, and 8 interview domains', () => {
    assert.equal(portfolioData.milestones.length, 5);
    assert.equal(portfolioData.portfolioProjects.length, 6);
    assert.equal(portfolioData.interviewDomains.length, 8);
  });
});

describe('Fine-tuning diagnostic gate & adaptation matrix', () => {
  it('tracks 3 structural dimensions and 10 unique adaptation methods', () => {
    assert.equal(finetuningData.structuralDimensions.length, 3);
    assert.deepEqual(
      finetuningData.structuralDimensions.map((d) => d.id),
      ['A', 'B', 'C']
    );
    assert.equal(finetuningData.methods.length, 10);
    assert.equal(new Set(finetuningData.methods.map((m) => m.id)).size, 10);
  });

  it('enforces 6 diagnostic gate scenarios (3 non-training, 3 training) and 8 readiness questions', () => {
    assert.equal(finetuningData.diagnosticScenarios.length, 6);
    const nonTraining = finetuningData.diagnosticScenarios.filter(
      (s) => !s.requiresTraining
    );
    const training = finetuningData.diagnosticScenarios.filter(
      (s) => s.requiresTraining
    );
    assert.equal(nonTraining.length, 3);
    assert.equal(training.length, 3);
    assert.equal(finetuningData.readinessQuestions.length, 8);
  });
});

describe('Cross-cloud matrix (8 jobs, 24 sub-roles, 93 services)', () => {
  it('matches exact AWS, Azure, and GCP service counts with full cross-cloud parity', () => {
    assert.equal(cloudMatrixData.jobs.length, 8);
    const subRoles = cloudMatrixData.jobs.flatMap((j) => j.subRoles);
    assert.equal(subRoles.length, 24);

    let awsCount = 0;
    let azureCount = 0;
    let gcpCount = 0;
    for (const sr of subRoles) {
      assert.ok(sr.aws.length > 0, `Missing AWS mapping for ${sr.subRole}`);
      assert.ok(sr.azure.length > 0, `Missing Azure mapping for ${sr.subRole}`);
      assert.ok(sr.gcp.length > 0, `Missing GCP mapping for ${sr.subRole}`);
      awsCount += sr.aws.length;
      azureCount += sr.azure.length;
      gcpCount += sr.gcp.length;
    }

    assert.equal(awsCount + azureCount + gcpCount, 93);
    assert.equal(awsCount, 31);
    assert.equal(azureCount, 31);
    assert.equal(gcpCount, 31);
  });
});

describe('Global command-palette search index', () => {
  it('indexes modules, methods, diagnostic gates, cloud services, and figures with unique IDs', () => {
    const items = buildGlobalSearchIndex();
    assert.equal(items.length, globalSearchItems.length);
    assert.ok(items.length >= 150, `Expected >= 150 items, got ${items.length}`);

    const ids = new Set(items.map((item) => item.id));
    assert.equal(ids.size, items.length, 'Search index IDs must be unique');

    const cloudServiceItems = items.filter((item) =>
      item.id.startsWith('cloud-service-')
    );
    assert.equal(cloudServiceItems.length, 93);

    const figureItems = items.filter((item) => item.id.startsWith('figure-'));
    assert.equal(figureItems.length, 3);
  });
});
