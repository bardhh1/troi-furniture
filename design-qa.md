# Troi Furniture Concept 03 visual QA

Compared all 21 artboards in [Troi Furniture — Website Concept 03](https://app.paper.design/file/01M9NMGZ0DRQTDDN683HC7Q7CB/Pa1) with the local site in Chrome. The references use Paper’s React exports, the original image assets, and the same self-hosted fonts. Screenshots were captured at the artboard widths with reduced motion enabled.

The nine desktop and nine mobile pages cover the homepage, collection, five furniture detail pages, process, and contact. Three additional mobile screens cover the open menu, category picker, and confirmation. All 21 screenshot pairs have matching dimensions. At most one pixel per screen differed by more than 25 in any RGB channel.

Interaction checks covered the intro, carousel, navigation, five-category collection, category selection with form data retention, WhatsApp draft, visitor-confirmed submission, gallery, and FAQ. Tests covered nine viewport widths from 320 to 1920. The outbound WhatsApp action was intercepted. Lint, the production build, and Astryx Doctor passed.
