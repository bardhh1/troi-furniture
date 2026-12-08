# Troi Furniture design

The site is a portfolio for people commissioning made-to-measure furniture. Its palette comes from Troi’s logo and its photography comes from Troi’s installations.

## Shared system

- Palette and controls come from [the Troi theme](src/troi-theme.js), an extension of Astryx Neutral. The two sampled logo colors are silver `#CDCEBC` and gold `#CAA65D`. Use pale silver tints for the portfolio, charcoal around the opening and hero, and gold for primary actions and the opening seam.
- Sentient is the display face. Hanken Grotesk is the reading and control face. Keep captions and navigation in sentence case.
- [Structural tokens](src/tokens.css) define the common page width, gutters, section spacing, and heading scale. Keep the content centered and capped on wide displays.
- Real installation photos carry the page. Keep them still on hover and preserve their lighting. The hero caption sits on a charcoal tab at the edge of the photo.
- Use Astryx buttons for calls to action and gallery controls. Use underlined text links for secondary destinations. Preserve the native project dialog and its keyboard behavior.

## Page shapes

- **Home** opens with a wide installation photograph above a separate title and actions. On the first home load of a tab session, the two colors of the Troi monogram come together and two panels open to the photograph. The opening takes 1.5 seconds, can be skipped, and is omitted for reduced motion and direct visits to other pages. The portfolio continues with four categories, two angles of the Rajana bedroom, and the process.
- **Gallery** puts category choices directly above the project photographs. Every photo caption stays visible, and a project URL can open its viewer directly.
- **Contact** groups the quote and phone actions together. The workshop photograph, address, opening hours and directions form a second group.
