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
  mobile browser behavior, persistence when browser policy blocks local
  file origin storage, and all supported desktop browsers. Those are future
  validation gates. This is a source-only experimental release, not a validated training course.
