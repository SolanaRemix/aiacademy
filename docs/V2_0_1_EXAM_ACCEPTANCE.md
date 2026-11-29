# V2.0.1 exam acceptance

| Gate | Result |
| --- | --- |
| Exam start | PASS in the isolation script for `ai-foundations`. |
| Tutor hidden during the open attempt | PASS. The pause returned before a provider call. |
| Expired attempt | PASS. The old row became `expired` and a new attempt id was issued. |
| Score persistence and certificate rules | Existing code. A revoked foundations certificate stayed revoked in the same script. |
| Practice check | Existing `submitCheck`. Not replayed in this pass. |
| Flashcard is not an exam pass | The review does not write `lesson_progress` or a certificate. |
| Wrong-answer study plan | NOT ADDED. The knowledge check still shows the stored explanation. It does not build a new subject map. |
| Browser exam | NOT TESTED. |
