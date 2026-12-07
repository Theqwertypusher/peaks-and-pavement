import { definePlugin, defineRule } from 'vite-plus/lint/plugins';

const ALLOWED = [
  /^WHY: \S/,
  /^(oxlint|eslint)-disable(-next-line|-line)? [\w/,@-]+ -- \S/,
  /^@ts-expect-error -- \S/,
  /^\/ <reference /,
];

function isAllowed(comment) {
  if (comment.type === 'Block' && comment.value.startsWith('*')) {
    return true;
  }
  const text = comment.value.trim();
  return ALLOWED.some((pattern) => pattern.test(text));
}

const prefixedCommentsOnly = defineRule({
  meta: {
    type: 'problem',
    messages: {
      unprefixed:
        'Comments are not allowed unless they explain a non-obvious reason. Rewrite the code so it explains itself, or start the comment with "WHY: ". Disables need "-- reason".',
    },
  },
  create(context) {
    return {
      Program() {
        for (const comment of context.sourceCode.getAllComments()) {
          if (!isAllowed(comment)) {
            context.report({ loc: comment.loc, messageId: 'unprefixed' });
          }
        }
      },
    };
  },
});

export default definePlugin({
  meta: { name: 'local' },
  rules: { 'prefixed-comments-only': prefixedCommentsOnly },
});
