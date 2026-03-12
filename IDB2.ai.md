# 14. AI Report

## Summary of AI Interactions

Tools used:

ChatGPT (GPT-5.3)  
GitHub Copilot (GPT-5.2-Codex)

AI tools were used primarily for debugging assistance, conceptual clarification, and reviewing implementation approaches.

Debugging help included identifying backend errors such as missing Python modules, diagnosing Docker build issues, and explaining why Flask applications failed during GitLab CI pipeline execution.

Conceptual clarification included explanations of RESTful API design, Flask blueprint structure, and how frontend JavaScript applications communicate with backend APIs. AI tools also helped explain how Docker containers build and run development environments.

Code improvement suggestions included organizing backend files into routes, models, and services and creating reusable frontend functions for API requests.

Alternative approaches included suggestions to simplify API integration using helper functions and recommendations to test API endpoints with Postman before integrating them into the frontend.

---

## Reflection on Use

AI assistance helped clarify several technical concepts encountered during development. In particular, it helped explain how REST APIs connect a frontend application to a backend service and how Flask blueprints allow modular routing within the backend.

The explanations also helped me better understand Docker container builds and how containerization ensures consistent environments across different machines.

When evaluating AI suggestions, I focused on keeping ideas that aligned with our project architecture and assignment requirements. Suggestions that introduced unnecessary complexity or did not match our existing project structure were ignored.

In some cases the AI produced suggestions that assumed files or configurations that did not exist in our project. These issues were detected by testing the code locally and reviewing server error messages.

---

## Evidence of Independent Work

Before:

<div class="slideshow-slide" style="background: linear-gradient(135deg, #E84C3D 0%, #C1121F 100%);">

After:

<div class="slideshow-slide" style="background-image: linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('../Photos/Sushi%20chef.png'); background-size: cover; background-position: center;">

I wanted to add real images to the slideshow component rather than using simple color gradients. After adding the images, the text became difficult to read. AI explanations helped me understand how to apply layered CSS backgrounds to add a semi-transparent overlay that darkens the image while keeping the image visible.

This change improved the visual design and helped me understand how CSS background layering works.

---

## Integrity Statement

"I confirm that the AI was used only as a helper (explainer, debugger, reviewer) and not as a code generator. All code submitted is my own work."