# CS208 Full Stack Final Project

This is a full-stack application for CS208, built with Node.js, Express, and
MariaDB (MySQL). It serves as a template for developing web applications using
modern JavaScript practices. Please read the following instructions carefully
because some of the setup only needs to be done once. If you are experiencing
problems, please refer to the troubleshooting section before requesting
assistance or rerunning the setup scripts.

# Database Setup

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


Optional: Check to make sure the tables were created correctly
```bash
mysql -u root -p -e 'show databases;'
```


# Node.js Setup

Run the following commands to set up the project:

```bash
npm install
npm start
```

# Troubleshooting

## Database User and Password

If you are having issues connecting to the database, ensure that you have set
the correct user and password in the `db.js` file. If you have set up a
different user and password, you will need to update the' db.js' file
accordingly. If you have used all the setup scripts out of the box you should
not have to change anything.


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

## Setup Instructions

## Design Decisions
I had the newest comment at the top of the page by ordering by id in descending order. That way if someone adds a new comment, theirs shows up at the top of the list.

At the moment, the comments can only be edited or deleted using sql and the command line. I intentionally left it this way because 

## Edge Cases

Have I addressed?
-timezone
-user cannot edit or delete comments and neither can the website owner without altering the database directly
-entering blank things on the form- this addresssed in the form by having the required attribute and it is also addressed in the db by having not null. 
-error messages need to be fancier I think.
-mobile friendly
-accessiblity
-What happens if the server/API is unreachable? (The UI should display a friendly message, not break.)
-What happens if a user submits a comment with only whitespace? An alert pops up telling them to enter text and then refreshes the page. This is not my ideal thing, I would prefer for the alert to pop up right next to the text box that has only whitespace and then go away once the user has typed correctly. I don't want to refresh the page or make them retype everything.
-What happens if a user submits extremely long input (e.g., 10,000 characters)? they cant because i did a varchar limit of 1000 characters. That seemed reasonable to me.
-What happens if the user rapidly double-clicks the submit button? - so far, nothing bad happens, the comment only posts once.





## Challenges and Learnings

I had to try a few different methods to get the timestamp formatted the way I wanted it. I learned that if I adjusted the formatting in a js file, then it would cause a reference error because the pug has already rendered before the browser can see the <script> and execute the javascript. The simple solution was to include the javascript directly in the pug file. If I have more time, I think it would be better to change this in the routes so that the date is already formatted when the pug is rendered. I also left it formatted in my local timezone, but I think that if someone used this app in a different part of the world, I would like for it to format in their local timezone, not US/Boise. I have decided not to worry about this for now because I assume Downtown Donuts is mostly interested in local visitors.  

CSS styling was a great learning opportunity. Unfortunately, I focused on the desktop/tablet appearance and it seems to me that focusing on the mobile version first and then having a media query that readjusts everything for the desktop might be then easier way to do this.

## Citations

Not 100% sure how to cite
-used google gemini for pagination.

- Running the example project is documented [here](docs/example_project.md)
- An example README is provided [here](docs/README_example.md)

## To do
-mobile friendly

