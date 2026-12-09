// @ts-nocheck
// Task: SCRUM-14 Cabinet Audit Logger
// Author: Junior Dev Max

export class AuditLogger {
  prefix = '[VoltGrid]';

  logEvent(message: string) {
    console.log(`${this.prefix} ${message}`);
  }

  // 1. Logs a message after a delay
  logDelayed(message: string, delayMs: number) {
    setTimeout(function () {
      console.log(`${this.prefix} (delayed) ${message}`);
    }, delayMs);
  }

  // 2. Schedules 3 numbered startup checks (expects: Check 0, Check 1, Check 2)
  runStartupChecks() {
    for (var i = 0; i < 3; i++) {
      setTimeout(function () {
        console.log(`Startup check #${i}`);
      }, 100);
    }
  }
}
