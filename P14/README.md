# P14 - Responsive Portfolio Page

This practical is about making a webpage adjust properly to different screen sizes.

## Files

- `index.html` - page content and sections
- `style.css` - colours, layout and responsive styles

## What I used

- A mobile-first layout
- Flexbox for the header and navigation
- CSS Grid for the project cards
- Media queries for tablet and desktop screens
- Flexible widths and spacing
- A reduced-motion media query

## Run the page

Open `index.html` in a browser. In VS Code, you can also use the Live Server extension.

## Check responsiveness

1. Open the page in Chrome.
2. Open Developer Tools and turn on the device toolbar.
3. Check a few mobile, tablet and desktop widths.
4. Make sure the navigation and cards fit without horizontal scrolling.

## Lighthouse test

1. Open Developer Tools.
2. Select the Lighthouse tab.
3. Choose Mobile and run the report.
4. Check the suggestions under Performance, Accessibility, Best Practices and SEO.
5. Fix any issues shown and run the report again.

The required target for this practical is a mobile Lighthouse score of 80 or above. The actual score depends on the browser, device settings, network and audit conditions, so it should be recorded after running the test.

## What I learnt

I used media queries to change the layout at different screen widths. The project cards are shown in one column on small screens, two columns on tablets and three columns on wider screens.
