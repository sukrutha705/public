# Program 8 -- User Authentication with Express, MongoDB and bcrypt

## Requirements

-   Node.js and npm
-   MongoDB running locally
-   Postman

## Install dependencies

Run these commands inside the Program 8 folder:

``` bash
npm init -y
npm install express mongoose bcrypt
```

## Start MongoDB

Make sure your local MongoDB server is running.

## Run the program

``` bash
node app.js
```

Expected terminal messages include a successful MongoDB connection and
the server listening on port `3000`.

## Database

-   Database: `AuthDB`
-   Collection: `users` (created automatically when the first user is
    saved)
-   Connection: `mongodb://127.0.0.1:27017/AuthDB`

## Postman requests

Set the method to `POST`, choose **Body → raw → JSON**, and use
`http://localhost:3000` as the base URL.

### 1. Register a user

`POST http://localhost:3000/auth/register`

``` json
{
  "username": "student1",
  "password": "12345"
}
```

Expected: HTTP `201` and a registration-success message.

### 2. Try registering the same username again

Send the registration request again with `student1`.

Expected: a message that the username already exists. Depending on the
exact error handling in your code, a duplicate-key database error may
instead be returned.

### 3. Login with the correct password

`POST http://localhost:3000/auth/login`

``` json
{
  "username": "student1",
  "password": "12345"
}
```

Expected: HTTP `200` and a login-success message.

### 4. Login with an incorrect password

Use the same username with password `wrong123`.

Expected: HTTP `401` and an invalid-credentials message.

### 5. Login with an unknown username

Use username `unknown` and any password.

Expected: HTTP `401` and an invalid-credentials message.

## Important testing conditions

-   Register before attempting login.
-   Use the same username and password when checking successful login.
-   Passwords should be stored as bcrypt hashes, not plain text.
-   Check that a repeated username is rejected.
-   Check the HTTP status codes and response messages.

## Useful notes

-   `express.json()` parses incoming JSON request bodies.
-   The `User` model normally maps to the MongoDB collection `users`.
-   Changing the database name in the MongoDB URI selects a different
    database; it does not move existing records from another database.
