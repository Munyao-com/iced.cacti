# Iced Cacti

The Iced Cacti site: plain HTML, CSS and a small script. No build step.

- `content/videos.json` holds the videos. To add one, copy an entry, paste the YouTube id, and write three short lines: what it is about, the art it ties to, and how the story is told. Newest first.
- `content/gallery.json` holds the art and photos. Put the picture in `assets/media` and add one entry.
- The request form (merch, a painting, or something else) is sent by email to zikki@munyao.com through FormSubmit. The first message triggers a one-time confirmation email from FormSubmit.
- `family/` is the shared Munyao family bar.

This is a test build. It is not connected to icedcacti.com, and there is no CNAME file on purpose.
