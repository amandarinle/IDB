### Summary of AI Interactions: List the tools used (e.g., ChatGPT, Copilot, etc.). Debugging help (error explanation, bug location, runtime issue) Conceptual clarification (CS concept, syntax, algorithm idea) Code improvement (style, efficiency, readability, testing) Alternative approaches (asking “is there a simpler way?”) Other (describe)

    Tools used: GitHub Copilot (GPT-5.2-Codex). 
    Debugging help: explained why a local preview server failed on port 8000 and switched to a free port. Conceptual clarification: explained Bootstrap carousel requirements, grid layout usage. 
    Code improvement: suggested layout structure for the CSS organization. 
    Alternative approaches: suggested using Bootstrap docs/examples and Live Server/DevTools for iterative design. Other: none.


### Reflection on Use
    What specific improvements to your code or understanding came from this AI interaction?
    How did you decide what to keep or ignore from the AI’s suggestions?
    Did the AI ever produce an incorrect or misleading suggestion? How did you detect that?

    I learned how Bootstrap’s carousel and grid classes work together and how to organize custom CSS. I also learned that class naming is flexible as long as Bootstrap’s required classes remain. Sometimes the AI would want to overly help by coding random things that I had to remove after noticing them because of my knowledge of the rubric and what I wanted on the website.


### Evidence of Independent Work: Paste a before-and-after snippet (3–5 lines max) showing where you changed your own code in response to AI guidance.
    In 2–3 sentences, explain what you learned by making this change.

    Before:
    <div class="slideshow-slide" style="background: linear-gradient(135deg, #E84C3D 0%, #C1121F 100%);">

    After:
    <div class="slideshow-slide" style="background-image: linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('../Photos/Sushi%20chef.png'); background-size: cover; background-position: center;">

    I wanted to add actual images to the slideshow instead of just colors to make it more visually appealing. After I did that the text was hard to read so the AI helped me understand how to layer a semi-transparent dark overlay using CSS to darken the photos while keeping them visible. This taught me how CSS background layering works and why render order matters for combining effects with images.


### Integrity Statement
    "I confirm that the AI was used only as a helper (explainer, debugger, reviewer) and not as a code
    generator. All code submitted is my own work."