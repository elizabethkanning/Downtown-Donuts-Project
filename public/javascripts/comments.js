/* I copied this entire js file from Gemini */
const list = document.getElementById('comments-list');
const btn = document.getElementById('load-more-btn');

/* Adds more comments after the user clicks 'Load more comments' */
if (list && btn) {
  btn.addEventListener('click', async () => {
    btn.disabled = true;
    btn.textContent = 'Loading...';

    try {
      const offset = list.children.length;
      const res = await fetch(`/api/comments?offset=${offset}`);
      if (!res.ok) throw new Error('Network error');

      const data = await res.json();

      data.comments.forEach((val) => {
        const li = document.createElement('li');
        li.className = 'comment-item';

        const heading = document.createElement('h4');
        const titleSpan = document.createElement('span');
        titleSpan.textContent = `${val.title} - ${val.rating} `;

        const starSpan = document.createElement('span');
        starSpan.textContent = Number(val.rating) === 1 ? 'star' : 'stars';
        heading.append(titleSpan, starSpan);

        const commentP = document.createElement('p');
        commentP.textContent = val.comment;

        const authorP = document.createElement('p');
        const authorSpan = document.createElement('span');
        authorSpan.textContent = `- ${val.firstName.trim()}`;
        authorP.appendChild(authorSpan);

        /* Formats the date for the timestamp */
        const date = new Date(val.postedAt);
        const localDateTime = date.toLocaleString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
          timeZone: 'America/Boise'
        });

        const dateP = document.createElement('p');
        const dateSpan = document.createElement('span');
        dateSpan.className = 'italic';
        dateSpan.textContent = localDateTime;
        dateP.appendChild(dateSpan);

        li.append(heading, commentP, authorP, dateP);
        list.appendChild(li);
      });

      if (data.hasMore) {
        btn.disabled = false;
        btn.textContent = 'Load more comments';
      } else {
        btn.remove();
      }
    } catch (err) {
      console.error('Failed to load comments:', err);
      btn.disabled = false;
      btn.textContent = 'Load more comments';
    }
  });
}
