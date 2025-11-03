# Current Features

## Layers

1. `Data model` - Types for Student, Course, Period, CourseRequest, CourseData and ComputedStudent.

2. `Pure utilities` - `summarizeUnderRequested` and helpers compute derived values from a CourseData.

3. `Presentation` - Students component renders the table. Styling uses CSS Modules.

4. `Testability` - Unit tests in isolation.
  
## Key decisions

1. `Pure functions for calculations` - Makes logic easy to test and reuse.
2. `CSS Modules` - Keeps styles scoped and simple.

## Design notes

1. A student is under requested when requestedPeriods is less than totalPeriods in the day.
2. Over requested is allowed and means requestedPeriods is greater than totalPeriods.
3. Course priority is not used for the computed calculation, but the data model preserves it for future logic.
4. IEP and ELL flags are informational only.