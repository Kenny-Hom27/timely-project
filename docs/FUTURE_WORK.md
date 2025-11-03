# Future work

## Product features

1. Display unfilled periods count for under requested students and overflow count for over requested.
2. Allow table columns to sort by increasing/decreasing/alphabetical order.
3. Flag filters - filter and segment by IEP and ELL.
4. Add search bar to find by name and course.
5. Add pagination for schools with a large amount of students.
6. Export and import - CSV and JSON.
7. Make it more mobile friendly.

## Data and integrations

1. `Real API client` -  In the current setup, the app fetches mock data locally (from `studentData.json`) through a helper in `api/getSchoolData.ts`.
To make this production-ready - Replace the mock API call in `getSchoolData` with a real HTTP request to the backend or REST API.

2. `Schema validation` - Validate incoming data and perform key normalization.

## Engineering quality

1. `Testing depth` - Check edge cases, duplicates, missing courses, mixed period lengths, very large inputs.

2. `Accessibility and UX` - Dropdown focus styles, row highlighting, and semantics for screen readers.
