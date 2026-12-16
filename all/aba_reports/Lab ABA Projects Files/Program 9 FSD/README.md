# Program 9 -- Passport.js Local Authentication with Sessions

## Requirements

-   Node.js and npm
-   MongoDB running locally
-   Postman

## Install dependencies

Run inside the Program 9 folder:

``` bash
npm init -y
npm install express mongoose passport passport-local express-session bcrypt
```

## Start MongoDB and the server

Make sure MongoDB is running, then execute:

``` bash
node app.js
```

The simplified version discussed for this program listens on port
`3001`. Use the port shown in your `app.js` if it is different.

## Database

-   Database: `PassportDB`
-   Collection: `users`
-   Connection: `mongodb://127.0.0.1:27017/PassportDB`

The `users` collection is normally created automatically when the first
user is saved.

## Postman setup

Use `http://localhost:3001` as the base URL (adjust if your app uses
another port).

**Important:** Enable Postman's cookie jar / cookie handling.
Session-based login depends on the session cookie being sent with later
requests.

### 1. Register

`POST http://localhost:3001/register`

Body → raw → JSON:

``` json
{
  "username": "student1",
  "password": "12345"
}
```

Expected: a registration-success response.

### 2. Login with correct credentials

`POST http://localhost:3001/login`

``` json
{
  "username": "student1",
  "password": "12345"
}
```

Expected: a login-success response and a session cookie.

### 3. Access the protected home route

`GET http://localhost:3001/home`

Expected: HTTP `200` and the authenticated/home response. Send the same
session cookie; Postman normally retains it automatically.

### 4. Login with an incorrect password

`POST http://localhost:3001/login`

``` json
{
  "username": "student1",
  "password": "wrong123"
}
```

Expected: authentication failure (commonly HTTP `401`, depending on the
callback response in your code).

### 5. Access home without a session

Clear the cookies for `localhost`, then send:

`GET http://localhost:3001/home`

Expected: access denied / unauthenticated response.

### 6. Logout

`GET http://localhost:3001/logout`

Expected: logout-success response and the session is ended.

### 7. Try the protected route after logout

`GET http://localhost:3001/home`

Expected: access denied because the user is no longer authenticated.

## Important testing conditions

-   Register the user before login.
-   Correct login should establish a session.
-   Keep cookies enabled between login and protected-route requests.
-   Test the protected route both before login and after logout.
-   Test an incorrect password.
-   `serializeUser` stores the user identifier in the session;
    `deserializeUser` loads the user for later requests.

## Route reminder

These route paths reflect the simplified Program 9 version discussed
earlier. If your source mounts routes under a prefix (for example
`/auth`), include that prefix in the Postman URL.
