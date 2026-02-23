#1 What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

Ans: getElementById() selects one element by its unique ID. getElementsByClassName() selects    multiple elements by class name and returns a live list.
querySelector() selects the first element that matches a CSS selector, while querySelectorAll() selects all matching elements and returns a static list.


#2 How do you create and insert a new element into the DOM?

Ans:  Create a new element using document.createElement(). Add content to it, then insert it into the page using appendChild() or append().

#3 What is Event Bubbling? And how does it work?

Ans: Event bubbling is when an event starts on the element you click and then moves up to its parent elements.For example if you click a button inside a div, the click event first runs on the button, then on the div, and then up to the body and document. This upward movement is called bubbling.

#4 What is Event Delegation in JavaScript? Why is it useful?

Ans:  Event delegation is a technique where you add one event listener to a parent element instead of adding separate listeners to many child elements.It works because of event bubbling  when a child element is clicked, the event moves up to the parent, and the parent can handle it. This is useful because it improves performance

#5 What is the difference between preventDefault() and stopPropagation() methods?

Ans: preventDefault() stops the browser’s default action. For example, it can stop a form from submitting or a link from opening.stopPropagation() stops the event from moving up (or down) the DOM. It prevents the event from triggering handlers on parent elements.