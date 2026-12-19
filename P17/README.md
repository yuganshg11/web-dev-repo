# P17 - Portfolio Data Array

In this practical, I created a small portfolio page where project details are stored in an array of objects. The page displays the projects and lets the user view all projects, completed projects or the most popular ones.

## Files

- `index.html` - the page structure and project sections
- `style.css` - layout, cards and responsive styling
- `script.js` - project data and JavaScript array operations

## Array methods used

1. **map()** - gets the project titles and helps create the project cards.
2. **filter()** - selects only projects whose status is completed.
3. **reduce()** - adds the likes of all projects to get the total.
4. **sort()** - arranges a copied array by likes.
5. **slice()** - selects the first three projects from the sorted list.

## Other JavaScript concepts

- **Array of objects:** Each project has details like its title, category, status and likes.
- **Spread operator:** `[...projects]` makes a copy before sorting, so the original array stays as it is.
- **Loops:** `forEach()` is used to update the active button.
- **Functions and events:** Button clicks decide which projects are displayed.
- **Template literals:** Used to add project details to the HTML.

## How to run

Open `index.html` in a browser, or run it with Live Server in VS Code. The JavaScript file is linked at the bottom of the HTML page.

## Try it out

- Click **All projects** to see the full list.
- Click **Completed** to see only finished projects.
- Click **Popular** to see the three projects with the highest likes.
- Open the browser console to see the array method results.

## What I learnt

I learnt how to store related information as objects inside an array and work with that data using JavaScript array methods. I also practised copying arrays with the spread operator and displaying filtered results on a webpage.
