1. Difference between getElementById, getElementsByClassName, querySelector

Ans: getElementById selects one element using ID.
getElementsByClassName selects multiple elements using class and returns HTMLCollection.
querySelector selects first matching element.
querySelectorAll selects all matching elements and returns NodeList.

2. Create and Insert new element

Ans: Use document.createElement().
Then use appendChild() or append() to insert into DOM.

3. Event Bubbling

Ans: Event bubbling means when an event happens on a child element,
it propagates upward to parent elements.

4. Event Delegation

Ans: Instead of adding event listener to multiple child elements,
we add one listener to parent and detect target.
It improves performance.

5. preventDefault vs stopPropagation

Ans: preventDefault stops default browser behavior.
stopPropagation stops event bubbling.