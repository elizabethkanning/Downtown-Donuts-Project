var express = require('express');
var router = express.Router();

/* I think I need to update these ones so they look like the other ones with all the error catching and such*/
router.get('/', (req, res) => res.render('index'));
router.get('/about', (req, res) => res.render('about'));
router.get('/menu', (req, res) => res.render('menu'));

/* GET comments page*/
// router.get('/comments', function(req, res, next){
//   try {
//     req.db.query('SELECT * FROM comments;', (err, results) => {
//       if (err) {
//         console.error('Error fetching comments:', err);
//         return res.status(500).send('Error fetching comments');
//       }
//       res.render('comments', { title: 'Comments', comments: results }); //this line definitely needs attention or maybe its okay now
//     });
//   } catch (error) {
//     console.error('Error fetching items:', error);
//     res.status(500).send('Error fetching items');
//   }
// });

/* Adds title, rating, comment and name to the comments page*/
router.post('/create', function (req, res, next) {
    const { title, rating, comment, firstName } = req.body;
    if (title.trim() === '' || firstName.trim() === '' || comment.trim() === '') {
      res.send(`
        <script>
          alert("Please enter text!");
          window.location.href = "/comments";
        </script>
      `);
    } 
    else {
      try {
        req.db.query('INSERT INTO comments (title, rating, comment, firstName) VALUES (?, ?, ?, ?);', [title, rating, comment, firstName], (err, results) => {
          if (err) {
            console.error('Error adding comment:', err);
            return res.status(500).send('Error adding comment');
          }
          console.log('Comment added successfully:', results);
          // Redirect to the comments page after adding
          res.redirect('/comments');
        });
      } catch (error) {
        console.error('Error adding comment:', error);
        res.status(500).send('Error adding comment');
      }
    }
});

/* GET comments page (initial 10 comments)- copied from Gemini */
router.get('/comments', function(req, res, next) {
  req.db.query('SELECT * FROM comments ORDER BY postedAt DESC LIMIT 11 OFFSET 0;', (err, results) => {
    if (err) {
      console.error('Error fetching comments:', err);
      return res.status(500).send('Error fetching comments');
    }

    res.render('comments', {
      title: 'Comments',
      comments: results.slice(0, 10),
      hasMore: results.length > 10
    });
  });
});

/* GET next 10 comments as JSON - copied from Gemini*/
router.get('/api/comments', function(req, res, next) {
  const offset = parseInt(req.query.offset, 10) || 0;

  req.db.query('SELECT * FROM comments ORDER BY postedAt DESC LIMIT 11 OFFSET ?;', [offset], (err, results) => {
    if (err) {
      console.error('Error fetching more comments:', err);
      return res.status(500).json({ error: 'Error fetching comments' });
    }

    res.json({
      comments: results.slice(0, 10),
      hasMore: results.length > 10
    });
  });
});


// router.post('/delete', function (req, res, next) {
//     const { id } = req.body;
//     try {
//       req.db.query('DELETE FROM todos WHERE id = ?;', [id], (err, results) => {
//         if (err) {
//           console.error('Error deleting todo:', err);
//           return res.status(500).send('Error deleting todo');
//         }
//         console.log('Todo deleted successfully:', results);
//         // Redirect to the home page after deletion
//         res.redirect('/');
//     });
//     }catch (error) {
//         console.error('Error deleting todo:', error);
//         res.status(500).send('Error deleting todo:');
//     }
// });

module.exports = router;