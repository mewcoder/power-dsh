import ToolsService from '@deepseek-ai/dsh-tools';

/**
 * Start the real Tools service and, for 0.3 hosts, select the native root and
 * expose read-only legacy projections used by older behavior tests.
 */
export async function mountTools(root) {
  const fiber = root.plugin(ToolsService);
  await (typeof fiber?.await === 'function' ? fiber.await() : fiber);
  const tools = root.get('tools');
  if (!tools) throw new Error('Tools service did not activate.');
  if (typeof tools.setRoot === 'function') {
    const { NativeToolRegistry } = await import('@deepseek-ai/dsh-tools/pipeline');
    tools.setRoot(new NativeToolRegistry('power-dsh-test'));
  }
  if (typeof tools.getAll === 'function') {
    if (typeof tools.definitions !== 'function') {
      Object.defineProperty(tools, 'definitions', {
        configurable: true,
        value: scope => tools.getAll(scope),
      });
    }
    if (typeof tools.schemas !== 'function') {
      Object.defineProperty(tools, 'schemas', {
        configurable: true,
        value: scope => tools.getAll(scope).map(({ name, description, parameters }) => ({ name, description, parameters })),
      });
    }
  }
  return tools;
}
