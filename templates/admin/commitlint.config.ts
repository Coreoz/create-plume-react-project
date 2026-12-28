import type { UserConfig } from '@commitlint/types';
import { RuleConfigSeverity } from '@commitlint/types';

const Configuration: UserConfig = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // Enforces the subject to be lowercase
    'subject-case': [RuleConfigSeverity.Error, 'always', 'lower-case'],
    // Enforces the type (feat, fix, etc) to be lowercase
    'type-case': [RuleConfigSeverity.Error, 'always', 'lower-case'],
    // No period at the end of the subject
    'subject-full-stop': [2, 'never', '.'],
    'header-max-length': [2, 'always', 72],
    // Requires the scope in the commit message "feat(scope): message"
    'scope-empty': [2, 'never'],
    'scope-case': [2, 'always', 'lower-case'],
    // Empty line between header, body and footer to allow git to display well commit message
    'body-leading-blank': [2, 'always'],
    'footer-leading-blank': [2, 'always'],
  },
};

export default Configuration;
