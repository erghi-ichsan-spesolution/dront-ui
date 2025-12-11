import { RuleConfigSeverity } from '@commitlint/types';

/**
 * @type {import('@commitlint/types').UserConfig}
 */
const Configuration = {
  extends: ['@commitlint/config-conventional'],
  formatter: '@commitlint/format',
  rules: {
    'type-enum': [RuleConfigSeverity.Error, 'always', ['chore', 'docs', `style`, 'feat', 'fix', 'refactor', 'test']],
    'subject-case': [RuleConfigSeverity.Error, 'always', ['sentence-case']]
  }
};

export default Configuration;
