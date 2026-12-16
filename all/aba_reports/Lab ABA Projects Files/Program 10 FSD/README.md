# Program 10 -- Authentication, Passport.js and Role-Based Access Control (RBAC)

## Requirements

-   Node.js and npm
-   MongoDB running locally
-   Postman
-   MongoDB Compass (useful for changing a test user's role)

## Install dependencies

Run inside the Program 10 folder:

``` bash
npm init -y
npm install express mongoose passport passport-local express-session bcrypt
```

## Run

Start MongoDB, then run:

``` bash
node app.js
```

Use the port configured in `app.js` for all Postman requests. The
examples below use port `3000`; change it if your program listens on
another port.

## Database

-   Database: `CollegeDB`
-   Collections: `users` and `students`
-   Example connection: `mongodb://127.0.0.1:27017/CollegeDB`

The collections are normally created when the first documents are saved.

## Roles

-   `user`: can view student records.
-   `admin`: can access admin routes, add students and delete students.

Newly registered users receive the default `user` role in the simplified
version.

## Make a test admin

1.  Register a user using the registration endpoint.
2.  Open MongoDB Compass and connect to `mongodb://127.0.0.1:27017`.
3.  Open `CollegeDB` → `users`.
4.  Edit that user's `role` field from `user` to `admin`.
5.  Log out and log in again so the session reflects the updated user
    data.

Do not change the role field to a value outside the schema's allowed
roles (`admin` or `user`).

## Postman setup

Use `http://localhost:3000` as the base URL (adjust to your app's port).
Keep Postman's cookie handling enabled because Passport uses sessions.

### 1. Register a normal user

`POST http://localhost:3000/register`

Body → raw → JSON:

``` json
{
  "username": "student1",
  "password": "12345"
}
```

Expected: registration success; role defaults to `user`.

### 2. Login

`POST http://localhost:3000/login`

``` json
{
  "username": "student1",
  "password": "12345"
}
```

Expected: login success and a session cookie.

### 3. Try the admin route as a normal user

`GET http://localhost:3000/admin`

Expected: HTTP `403` (authenticated, but not authorized as admin).

### 4. View students as a normal user

`GET http://localhost:3000/students`

Expected: HTTP `200` and the student list (possibly an empty array).

### 5. Try adding a student as a normal user

`POST http://localhost:3000/students`

Body → raw → JSON:

``` json
{
  "usn": "1XX23CS001",
  "name": "Asha",
  "branch": "CSE",
  "semester": 5
}
```

Expected: HTTP `403` because only admins can add students.

### 6. Promote the test account and log in as admin

Change `student1`'s role to `admin` in Compass, log out, and log in
again.

### 7. Access admin route

`GET http://localhost:3000/admin`

Expected: HTTP `200` and the admin response.

### 8. Add a student as admin

`POST http://localhost:3000/students`

Use the JSON body from step 5.

Expected: student is added successfully.

### 9. Delete a student as admin

`DELETE http://localhost:3000/students/<STUDENT_ID>`

Replace `<STUDENT_ID>` with the `_id` returned by MongoDB or the
add-student response.

Expected: successful deletion.

### 10. Test without logging in

Clear Postman cookies and request `GET /students` or `GET /admin`.

Expected: HTTP `401` for an unauthenticated request.

## Important testing conditions

-   Test both roles: `user` and `admin`.
-   A normal user should be blocked from admin-only routes.
-   An admin should be allowed to add and delete students.
-   An authenticated normal user should be able to view students.
-   An unauthenticated request should be rejected.
-   Keep the session cookie between login and protected requests.
-   `401` means unauthenticated; `403` means authenticated but
    forbidden.
