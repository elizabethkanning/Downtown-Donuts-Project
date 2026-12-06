# CS208 Full Stack Final Project
#### Name: Elizabeth Kanning
#### Class: CS208
#### Term: Fall 2026

This is a full-stack application for CS208, built with Node.js, Express, and
MariaDB (MySQL). It is a sample website for a donut shop. This website has three static pages: a landing page, an about page, a menu page. The fourth page, the comments page, is dynamically updated whenever the user enters a comment. Only the 10 most recent comments render and the user needs to select 'load more comments' to view more comments.


# Setup Instructions

Please read the following instructions carefully
because some of the setup only needs to be done once. If you are experiencing
problems, please refer to the troubleshooting section below.

To set up the database, run the `install_db.sh` script. This script will install
MariaDB and start the server running. You only need to run this script once per
Codespace.


```bash
./setup_scripts/install_db.sh
```

Use the following for questions that the script asks:

- Switch to unix_socket authentication [Y/n] n
- Change the root password? [Y/n] Y
  - Set the password to 12345
- Remove anonymous users? [Y/n] Y
- Disallow root login remotely? [Y/n] Y
- Remove test database and access to it? [Y/n] Y
- Reload privilege tables now? [Y/n] Y


Create the initial tables:

```bash
sudo mysql -u root -p < ./setup_scripts/create_demo_table.sql
```

Refer to the create_demo_table.sql file for details about the table and its fields.

# Node.js Setup

Run the following commands to set up the project:

```bash
npm install
npm start
```

# Troubleshooting

## Make sure the Database is installed and Running

If you encounter issues with the database, you can check the status of the
MariaDB service using the command below. If the service is not running, you can
start it with `sudo service mariadb start`. If the mariadb service is not
installed, you can run the `install_db.sh` script again to reinstall it.

```bash
@shanep ➜ /workspaces/CS208-full-stack (master) $ sudo service mariadb status
 * /usr/bin/mariadb-admin  Ver 10.0 Distrib 10.11.13-MariaDB, for debian-linux-gnu on x86_64
Copyright (c) 2000, 2018, Oracle, MariaDB Corporation Ab and others.

Server version          10.11.13-MariaDB-0ubuntu0.24.04.1
Protocol version        10
Connection              Localhost via UNIX socket
UNIX socket             /run/mysqld/mysqld.sock
Uptime:                 10 min 23 sec

Threads: 1  Questions: 90  Slow queries: 0  Opens: 33  Open tables: 26  Queries per second avg: 0.144
```

## Check that the demo database is created

You can check if the demo database is created by running the following command
in the MariaDB shell if you don't see a `cs208demo` database listed in the
output of the command below, you can run the `create_demo_table.sql` script to
create it.

```bash
@shanep ➜ /workspaces/CS208-full-stack (master) $ mysql -u root -p -e 'show databases;'
Enter password:
+--------------------+
| Database           |
+--------------------+
| cs208demo          |
| demo               |
| information_schema |
| mysql              |
| performance_schema |
| sys                |
+--------------------+
```

## HELP! I have tried everything and it still doesn't work!

If you have tried everything and it still doesn't work you may have accidentally
changed something. It is very difficult to troubleshoot issues without knowing
what you have changed. The only option is to delete your Codespace and create a
new one. This will reset everything to the original state. You can do this by
clicking on the "Delete Codespace" button in the Codespaces dashboard.

Follow these steps to delete your Codespace:

1. Make sure you have committed all your changes and pushed them to GitHub.
2. Go to the [Codespaces dashboard](https://github.com/codespaces).
![Delete Codespace](codespaces-delete.png)
3. Find your Codespace in the list and click on the "Delete" button next to it.
4. Confirm the deletion.
5. Create a new Codespace from the same repository and try again!


# Design Decisions
I had the newest comment at the top of the page by ordering by id in descending order. That way if someone adds a new comment, theirs shows up at the top of the list.  

At the moment, the comments can only be edited or deleted using sql and the command line. I intentionally left it this way because a customer of a donut shop should not be able to detlete or edit comments on the website. Only the website administrator should be able to do that.    

As far as the visual design of the website, I wanted to only design something that I could write by hand. I looked up various CSS elements, but I wrote and adjusted all the code by hand. It was a little more time-consuming but I learned a lot about styling. The next time I start a project like this, I will have a much better idea of how to organize everything into containers from the very beginning.    

To make the website mobile friendly, I added a media query to styles.css that stacks all the containers vertically so that the user simply scrolls down through all the webpage elements.    

After I had already added some of my own text to the website, I remembered that we are allowed to use Lorem Ipsum placeholder content. I decided to keep what I had already written and expland on it a little as my own creative writing project. I understand that the point of the project is not to advertise for Downtown Donuts, but I still had fun.  

The timestamp is another case that required a lot of research and some copying and pasting. I learned how a database can have a current timestamp column and implemented that, but I had a hard time formatting it the way I wanted. I turned to AI for help and copied some code to help with the formatting. The comments in comments.js indicate where I copied the code for the date object and formatted it.  

# Edge Cases
-What happens if the server/API is unreachable? I updated error.pug, the error handler in app.js and the error messages in index.js so that the page should display a message to let the user know what went wrong. The page still displays the header and nav so the user knows they are still on the same website.

-What happens if a user submits a comment with only whitespace? The whitespace is trimmed and then an alert pops up telling them to enter text and then refreshes the page. This is not my ideal solution but it seemed like the most simple one. I would prefer for the alert to pop up right next to the text box that has only whitespace and then go away once the user has typed correctly. I don't want to refresh the page or make them retype everything. For my next project, I will spend some time on that. However, other then to check for edge cases, it seems unlikely that a user would type only whitespace.  

-What happens if a user submits extremely long input (e.g., 10,000 characters)? They cannot do that because the varchar limit for comments is 1000 characters. 1000 characters is about 150-200 words and that seemed reasonable to me.  

-What happens if the user rapidly double-clicks the submit button? The comment only submits once and then error messages pop up indicating that the user cannot click submit if there are empty fields.  


# Challenges and Learnings

I had to try a few different methods to get the timestamp formatted the way I wanted it. I learned that if I adjusted the formatting in a js file, then it would cause a reference error because the pug has already rendered before the browser can see the <script> and execute the javascript. The simple solution was to include the javascript directly in the pug file. If were to try again, I think it would be better to change this in the routes so that the date is already formatted when the pug is rendered. I also left the date formatted in my local timezone, but I think that if someone used this app in a different part of the world, I would like for it to format in their local timezone, not US/Boise. I have decided not to worry about this for now because I assume Downtown Donuts is mostly interested in local visitors.    

CSS styling was a great learning opportunity. I focused on the desktop/tablet appearance and it seems to me that focusing on the mobile version first and then having a media query that readjusts everything for the desktop might be then easier way to do this. I think this project gave me the opportunity to finally start understanding the difference between `display: grid` and `display: flex`. I learned what a media query is for the first time and that was exciting as well.    

Getting the comments to only display 10 at a time and adding a button to load more was the part of the project where I truly gave in an asked AI for help. I made sure to read through all the code and made sure I understood it before copying and pasting. The comments in the code indicate the sections pasted from Google Gemini.  

## Citations
Refer to the inline comments to see which code was generated by Google Gemini. This includes one or two lines of code in the error handler, the date object for formatting the timestamp, and the "load more comments" functionality.  

All other code came from the existing template or was written or edited by me. 
I referenced the zyBooks often https://learn.zybooks.com/zybook/BOISESTATECS208PanterFall2026/ as well as searching for the answer to my questions on Google.  

Sites referenced by Google Gemini to answer my various queries:  
https://developer.mozilla.org/en-US/   
https://expressjs.com/  
https://stackoverflow.com/  
https://bootstrap.build/guides/  
https://www.geeksforgeeks.org/css/  




