# Part II: AI Report (Stage III)

## Summary of AI Interactions

Tools used:

ChatGPT (GPT-5.3)  
GitHub Copilot (GPT-5.2-Codex)

In Stage III, AI tools were primarily used to support implementation of search, filtering, and sorting features, as well as debugging frontend-backend integration.

AI helped with:

- Debugging API query issues (e.g., filters not returning expected results)  
- Understanding how to structure query parameters for filtering and sorting  
- Connecting React state to backend API calls  
- Troubleshooting frontend behavior when search and filter inputs did not update results  

AI was also used to clarify how to implement filtering on JSON fields (such as ingredients) and how to extend existing query logic without breaking current functionality.

## Reflection on Use

AI was helpful in understanding how to extend an existing system rather than building new features from scratch.

For example, ingredient filtering was implemented by following the same pattern used for cuisine and type filters. This reinforced the importance of consistency in software design.

It helped us clarify how frontend inputs (like search bars and dropdowns) trigger API requests and dynamically update the UI.

We did not rely on AI to generate full solutions. Instead, we used it to guide debugging and validate our approach. All final implementations were tested locally and integrated into our existing architecture.


## Evidence of Independent Work

Before:
if (filterCuisine) params.set("cuisine", filterCuisine);
if (filterType) params.set("type", filterType);

After:
if (filterCuisine) params.set("cuisine", filterCuisine);
if (filterType) params.set("type", filterType);
if (filterIngredient) params.set("ingredient", filterIngredient);

This change helped extended the existing filtering system rather than replacing it, to also account for ingredient filtering. 

## Integrity Statement

"I confirm that the AI was used only as a helper (explainer, debugger, reviewer) and not as a code generator. All code submitted is my own work."

