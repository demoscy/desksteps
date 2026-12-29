# DeskSteps prototype validation

- Model: Node test.cjs, 55 passing tests (five unique labs, valid/invalid and
  unknown actions, no incorrect advancement, correct progression, state
  sanitization and persistence serialization, no external resource/network
  APIs in HTML).
- Browser: isolated offline Firefox headless profile, 1400 × 1024 and
  390 × 980. Both rendered PASS (16 checks). A generated, separate test
  fixture used native button clicks through all 19 lesson steps, wrong-answer
  feedback, localStorage readback, native reset and retry dialogs, cancel,
  one-lesson restart, reset, focusable native buttons, aria-live/progress
  semantics, and no horizontal page overflow. To produce same-frame
  screenshot evidence, the test dispatches close immediately after native
  confirmation buttons close a dialog and checks returnValue; ordinary
  application dialogs rely on native asynchronous close events.
- Visual QA: the normal app was inspected at 1400 × 1024 and 390 × 1360.
  It renders without horizontal overflow, uses responsive navigation, and
  presents full-size tap targets and clear practice instructions.
- The app is a fictional, static model with no calls to live systems or
  accounts. No packages were installed and no external services were created.
- Not covered: real novice-user testing, TalkBack/VoiceOver and native
  mobile browser behavior, other browser storage-policy combinations, and all
  supported desktop browsers. Those are future validation gates. This is a source-only experimental release, not a validated training course.

## Storage fallback regression

- Firefox headless, isolated profiles: native storage denial was reproduced on the
  original release (all lessons completed, but completion copy claimed saving).
  The corrected completion message reflects the existing persistence flag.
  Regression fixtures check working and blocked storage, all lessons, completion
  message and footer consistency, and normal progress surviving profile reopen.
- On Firefox 162.0.2, all 11 blocked-storage checks and 11 working-storage
  checks passed, plus all 6 checks reopening the same working profile.
  Existing regression checks still pass: 55 model checks and 16 browser
  checks at each desktop and mobile viewport.
