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


TESTED RESULTS====================================================================
Bug 1
Problem:
Diagnosis:
Fix:
Verification:
AI Used? Yes / No
If yes, how did AI help?

Before AI Assistance:
I walked through this check list: 
 -Reviewed the structure of the files, names, routes and read me. 
 -Installed nodes and dependency libraries.
 -Ran the seed to create the database, ensure the database name aligns in the application.
 -Test the application.

I am using Postman to test and troubleshoot the API routes.

Bug 1
Problem: Asynchronous code | All Courses was not loading
Diagnosis: Server error 500, unable to load document
Fix: syntax error missing await in code line: const courses = await Course.find();
Verification: syntax error
AI Used? No
If yes, how did AI help?

Bug 2
Problem: Mongoose query choice | Courses not found error 404.
Diagnosis: Server error 500, unable to load document
Fix: syntax error method was not applied correctly, should be findById, id was inside parameters, parameters were in curly braces not needed.
Verification: syntax error
AI Used? No
If yes, how did AI help?

Bug 3
Problem: Mongoose query choice.
Diagnosis: Server error 500, unable to load document
Fix: syntax error method was not applied correctly, should be findById, id was inside parameters, parameters were in curly braces not needed.
Verification: syntax error
AI Used? No
If yes, how did AI help?

Bug 4
Problem: Route parameter | The search was returning null
Diagnosis: The title parameter, showed caseName, caseName is not declared in the model
Fix: changed courseName to title
Verification: syntax error
AI Used? Yes
If yes, how did AI help? AI, helped me to understand what each line does, I changed it the parameters to title, however, was not working, so I asked AI what was wrong, I did not save the file so the postman was not reading the update. AI review line by line and had me to test again, that is when I realized I did not saved my file. AI helped me to better understand the code and what I needed to review. 

Bug 5
Problem: Intended requirement is 1 through 6 units. | No error showing on postman.
Diagnosis: I only changed the max parameter from 9 to 6. This is not a requirement in the model, so either way the route worked.
Fix: Changed Max parameter from 9 to 6
Verification: Tested in postman by adding 9 and 6 units either way worked. 
AI Used? Yes.
If yes, how did AI help? Asked AI to identify any errors on this route and explain each method used, the only error detected was the max value. AI reminded me how to test the route in Postman as I forgot. 

My take away about using AI is that it is useful to debug the code, specifically with syntax, those are hard to catch and I found that AI has better eye on that; however, I do not allow AI to change my code, I notice that AI may change more than one file at the time and that can easily make me loose control of the application. So I rather ask AI for specific modules and pieces of codes, I always ask "without changing my code" help me to identify errors or help me to produce and I provide specific instructions about what exactly I need, most of the times is accurate, but sometimes can make recommendations that are off to what I need.
I like to use AI for starting my projects, that saves me a lot of time, then I take over on the polishing details that AI cannot necessary thing of. AI still a tool not a solution in my opinion.