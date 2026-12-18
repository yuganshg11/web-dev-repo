# P16 - JavaScript String Functions

In this practical, I made a small page to try out some common string operations in JavaScript. Each section takes some text and shows the result when its button is clicked.

## Files

- `index.html` - the page and input fields
- `style.css` - layout and styling
- `script.js` - string functions and button events

## Functions used

1. **formatName()** - trims extra spaces and changes a name to title case.
2. **createSlug()** - converts a title to lowercase and replaces spaces or special characters with hyphens.
3. **truncateText()** - shortens text when it is longer than the selected character limit.
4. **maskEmail()** - hides most of the username part of an email address.

## JavaScript methods and features

This exercise uses `trim()`, `replace()`, `toLowerCase()`, `slice()`, `charAt()`, `indexOf()`, `includes()`, `repeat()`, regular expressions, arrow functions and template literals.

## How to run

Open `index.html` in a browser, or use Live Server in VS Code. The JavaScript file is linked at the bottom of the HTML page.

## Try it out

- Enter a name with mixed capital letters and extra spaces.
- Type a page title with spaces and punctuation to make a slug.
- Change the character limit to see how the sentence is shortened.
- Enter an email address to see the username partly hidden.

## What I learnt

I practised using built-in string methods to clean, change and shorten text. I also learnt how to put the result of a function into a template literal and display it on a webpage after a button click.
