# Updating website announcements

Announcements are managed manually in `src/main.jsx`.

Find the `announcements` array near the top of the file and add an object for each announcement:

```js
const announcements = [
  {
    id: 1,
    date: "November 26, 2026",
    title: "Announcement headline",
    message: "Write the announcement message here."
  }
];
```

To publish another announcement, add another object with a unique `id`.
To remove an announcement, delete its object from the array and redeploy the website.

If the array is empty, the page displays the "No announcements at the moment" message.
