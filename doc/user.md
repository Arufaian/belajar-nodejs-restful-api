# Api spec for user

## Register User

### Endpoint: POST /api/users

Request Body:

```json
{
  "username": "atmin",
  "password": "admin123",
  "name": "joni joni yes papa"
}
```

Response Success:

```json
{
  "data": {
    "username": "atmin",
    "name": "joni joni yes papa"
  },
  "errors": false,
  "message": "Register success"
}
```

Response Error:

```json
{
  "error": "Password must contain at least 8 character"
}
```

## Login User

### Endpoint: POST /api/users/login

Request Body:

```json
{
  "username": "atmin",
  "password": "password123"
}
```

Response Success:

```json
{
  "data": {
    "token": "unique-token",
    "name": "joni joni yes papa"
  },
  "error": false,
  "message": "login successfully"
}
```

Response Error:

```json
{
  "error": "username or password is wrong. Try again!"
}
```

## Get User

### Endpoint: GET /api/users/current

Headers:

- authorization: Token

Response Success:

```json
{
  "data": {
    "username": "atmin",
    "name": "joni joni yes papa"
  },
  "error": false,
  "message": "Success get current data"
}
```

Response Error:

```json
{
  "error": "unauthorized"
}
```

## Update User

### Endpoint: PATCH /api/users/current

Headers:

- authorization: Token

Request body:

```json
{
  "username": "adminGanteng", //optional
  "name": "ujang setiawan" // optional
}
```

Response Sucess:

```json
{
  "data": {
    "username": "adminGanteng",
    "name": "ujang setiawan"
  },
  "error": false,
  "message": "Updating data successfully"
}
```

Response Error:

```json
{
  "error": "unauthorized"
}
```

## Delete User

### Endpoint: DELETE /api/users/current

Headers:

- authorization: Token

Response Success:

```json
{
  "message": "Success deleting data"
}
```

Response Error:

```json
{
  "error": "unauthorized"
}
```

## Logout User

### Endpoint DELETE /api/users/logout

Headers:

- authorization: Token

Response Success:

```json
{
  "message": "Logout Success"
}
```

Response Error:

```json
{
  "error": "unauthorized"
}
```
