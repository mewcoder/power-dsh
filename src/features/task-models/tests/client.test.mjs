import assert from 'node:assert/strict';
import { test } from 'node:test';
import { descendants, mount } from '../../../../tests/helpers/client-fixture.mjs';

const task = (title, status) => ({ id: title, title, status, target: 'session', selection: null, error: '' });
const reply = tasks => ({ ok: true, value: { revision: '{}', tasks, models: [] } });
const settle = () => new Promise(resolve => setImmediate(resolve));

test('automation model settings show only enabled tasks in catalog order and update on refresh', async () => {
  const app = await mount({ featureIds: ['task-models'], localeLanguage: 'zh' });
  app.set({ taskModelsEnabled: true });
  const ended = task('Ended task', 'ended');
  const paused = task('Paused task', 'paused');
  app.setTaskModelsReply(reply([ended, task('Zebra task', 'active'), paused, task('Antelope task', 'active')]));
  const render = () => descendants(app.renderTaskModels());
  const buttons = () => render().filter(node => node.type === 'button');
  const titles = () => render().filter(node => node.type === 'h3').map(node => node.props.children[0]);
  render();
  await settle();
  assert.deepEqual(buttons().flatMap(node => node.props.children), ['刷新']);
  assert.deepEqual(titles(), ['Zebra task', 'Antelope task']);
  assert.equal(app.rpcCalls.filter(call => call.method === 'readTaskModels').length, 1);

  app.setTaskModelsReply(reply([ended, paused]));
  await buttons()[0].props.onClick();
  assert.deepEqual(titles(), ['暂无已开启的自动化任务']);
  assert.equal(app.rpcCalls.filter(call => call.method === 'readTaskModels').length, 2);
  app.unmount();
});
