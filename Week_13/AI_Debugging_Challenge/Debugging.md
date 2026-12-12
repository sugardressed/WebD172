DEBUGGING RESULTS ===========================================================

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