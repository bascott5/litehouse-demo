**Any assumptions you made about the design or requirements**
For the "Orientation Variant" feature, I assumed that we always wanted the line length of the connectors to be the same between the two orientations. Since the parent container had a larger width than it did height, it would cause the line length to be thrown off due to them being sized in relation to their parent's dimensions whenever the orientation changed. I decided to make a variable to store the line's length so that it would be consistent when the screen is both horizontal and vertical.

**Trade-offs or decisions you made and why**
One decision I made when I was working on the "Step Click Interactivity" feature was to ensure that only the active step could be clicked to increment the active step. It made sense to me because when you click on a checkbox, a check comes up, so when you click on an active step, a check should come up.

**Anything you would improve given more time**
One thing I'd improve with more time is making sure the title and description stays in its parent container. I initially tried giving the "step-container" div the flex property but that completely threw off the vertical alignment of the steps. The div was centered in relation to the connectors rather than the steps like it was supposed to be. I wrestled with CSS for a bit trying to figure this out, and to prevent too much time being taken up on this, I decided to implement my next best solution by utilizing "absolute" on the title and description.

**Approximate time spent on the assignment**
It took me four hours to complete, with 30 minutes spent learning the codebase and an hour for each feature excluding the bonus feature which also took 30 minutes.