import { runCli } from './cli.js';

const P_NAME = 'email-triage-agent';
const P_SHORT = 'email triage agent';
const P_DESC = 'Triage email exports into priorities, action items, phishing warnings and reply drafts';

export async function runCli(args) {
  const program = args[0];
  switch (program) {
    case '--help':
    case '-h':
    case undefined:
      showHelp();
      process.exit(0);
    case 'demo':
      runDemo();
