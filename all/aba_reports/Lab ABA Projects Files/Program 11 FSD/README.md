# Program 11 -- Server-Side Session Management with Express

## Requirements

-   Node.js and npm
-   Postman or a web browser

This simplified program uses Express sessions and demo credentials. It
does not require MongoDB.

## Install dependencies

Run inside the Program 11 folder:

``` bash
npm init -y
npm install express express-session
```

## Run

``` bash
node app.js
```

The simplified version discussed earlier uses port `3000`. Check
`app.js` and adjust the Postman URLs if needed.

## Demo login details

-   Username: `admin`
-   Password: `1234`

These are hardcoded lab/demo credentials in the simplified version. Use
the credentials actually present in your source if they differ.

## Postman testing

The login route in this version uses an HTML form / URL-encoded form
data. In Postman, choose **Body → x-www-form-urlencoded** for the login
request.

### 1. Open the login page

`GET http://localhost:3000/`

Expected: login page/form.

### 2. Login with correct credentials

`POST http://localhost:3000/login`

Body → x-www-form-urlencoded:

  Key        Value
  ---------- -------
  username   admin
  password   1234

Expected: redirect or response indicating successful login.

### 3. Open dashboard

`GET http://localhost:3000/dashboard`

Expected: dashboard content. The session cookie should be retained by
Postman.

### 4. Test session visit counter

Send `GET /dashboard` more than once.

Expected: the visit count increases if the program maintains a
session-based counter.

### 5. Try dashboard without logging in

Clear cookies for `localhost`, then send:

`GET http://localhost:3000/dashboard`

Expected: redirect to login or an unauthenticated response.

### 6. Logout

`GET http://localhost:3000/logout`

Expected: logout response; session is destroyed and cookie is cleared.

### 7. Try dashboard after logout

`GET http://localhost:3000/dashboard`

Expected: access denied or redirect to login.

## Important testing conditions

-   Test correct and incorrect login credentials.
-   Keep cookies enabled between login and dashboard requests.
-   Verify that session data persists across requests.
-   Verify that logout destroys the session.
-   The discussed example sets the cookie lifetime to 60 seconds; test
    expiry after waiting at least one minute.
-   The default Express MemoryStore is for development/testing only, not
    production.
-   `httpOnly` cookies cannot be read by browser JavaScript; they are
    still sent automatically with matching requests.
