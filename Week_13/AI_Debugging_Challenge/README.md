# WEBD 172 — Week 13 AI Debugging Challenge

This Express/Mongoose application is **intentionally broken**.

The goal is to practice:

**Observe → Ask → Evaluate → Change → Run → Test**

## Setup

1. Make sure MongoDB is running.
2. Copy `.env.example` to `.env`.
3. Run `npm install`.
4. Run `npm run seed`.
5. Run `npm run dev`.
6. Open `http://localhost:3000`.

## Intended Behavior

`GET /api/courses` should return all courses.

`GET /api/courses/:id` should return one course object. Use an `_id` returned by the all-courses endpoint.

`GET /api/course/:title` should find a course by its title.

Example: `/api/course/Full%20Stack%20JavaScript`

`POST /api/courses` should create a course only when the title is present and units is an integer from 1 through 6.

Example body:

```json
{
  "title": "Server-Side JavaScript",
  "description": "An example course.",
  "units": 3
}
```

## Debugging Process

For each problem:

1. Test the behavior.
2. Record what actually happens.
3. Compare it with the intended behavior.
4. Give Copilot the relevant evidence.
5. Ask for an explanation before asking for a change.
6. Evaluate the suggestion.
7. Make one change.
8. Test again.

Suggested prompt:

```text
I am using Express and Mongoose.

Expected:
[expected behavior]

Actual:
[actual behavior]

Relevant code:
[code]

Do not change the code yet.
Explain the likely cause and what I should investigate.
```

The project contains intentional problems involving a Mongoose query, asynchronous code, a route parameter, middleware placement, and input validation.

Do not ask AI to repair the whole application at once.
