# Program 12 -- JWT Authentication with Express and bcrypt

## Requirements

-   Node.js and npm
-   Postman

The simplified version discussed earlier stores users in an in-memory
array, so it does not require MongoDB.

## Install dependencies

Run inside the Program 12 folder:

``` bash
npm init -y
npm install express bcrypt jsonwebtoken
```

## Run

``` bash
node app.js
```

The simplified version uses port `3000`. Check `app.js` and change the
Postman URLs if your port differs.

## Important

-   This version uses an in-memory users array. Registered users are
    lost when the server restarts.
-   The example JWT secret is hardcoded for lab demonstration only. Use
    the exact secret configured in your source.
-   JWT authentication does not use the Passport session cookie from
    Program 9/10.

## Postman requests

Set the base URL to `http://localhost:3000`. For JSON requests, choose
**Body → raw → JSON**.

### 1. Register

`POST http://localhost:3000/auth/register`

``` json
{
  "username": "student1",
  "password": "12345"
}
```

Expected: registration-success response.

### 2. Login

`POST http://localhost:3000/auth/login`

``` json
{
  "username": "student1",
  "password": "12345"
}
```

Expected: login-success response containing a JWT token. Copy the token.

### 3. Access profile with a valid token

`GET http://localhost:3000/auth/profile`

In **Headers**, add:

  Key             Value
  --------------- ------------------------------
  Authorization   Bearer PASTE_YOUR_TOKEN_HERE

Expected: HTTP `200` and the authenticated user's profile/details.

### 4. Access profile without a token

`GET http://localhost:3000/auth/profile`

Remove the Authorization header.

Expected: HTTP `401` (token missing).

### 5. Access profile with an invalid token

Send the same request with:

`Authorization: Bearer invalidtoken123`

Expected: HTTP `403` (invalid token) in the discussed middleware.

### 6. Test an expired token

Use a token after its configured expiry time, or temporarily set a very
short expiry for a lab test.

Expected: token verification fails and protected access is rejected.

### 7. Test wrong login password

Repeat the login request using password `wrong123`.

Expected: login failure; no valid token should be issued.

## Important testing conditions

-   Register before login.
-   Copy the token returned by a successful login.
-   Send the token in the `Authorization` header using the
    `Bearer <token>` format.
-   Test missing, invalid and expired tokens.
-   A token should not be placed in the request body unless your code
    explicitly expects that.
-   Restarting the server clears the in-memory user array in this
    version.
