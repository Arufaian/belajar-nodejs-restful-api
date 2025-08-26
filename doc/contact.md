# Contact APi

## Create contact

### Endpoint: POST /api/contacts/

Headers:

- authorization: Token

Request Body:

```json
{
  "first_name": "alfian",
  "last_name": "ilyasya",
  "phone": "083897653211",
  "email": "alfian@example.com"
}
```

Response Success:

```json
{
  "data": {
    "first_name": "alfian",
    "last_name": "ilyasya",
    "phone": "083897653211",
    "email": "alfian@example.com"
  },
  "message": "Success create contact"
}
```

Response Error:

```json
{
  "error": "unauthorized"
}
```

## Update Contact

### Endpoint: PUT /api/contacts/:id

Headers:

- authorization: Token

Request Body:

```json
{
  "first_name": "joni",
  "last_name": "kurniawan",
  "phone": "083897653222",
  "email": "joni@example.com"
}
```

Response Success:

```json
{
  "data": {
    "first_name": "joni",
    "last_name": "kurniawan",
    "phone": "083897653222",
    "email": "joni@example.com"
  },
  "message": "Success update contact"
}
```

Response Error:

```json
{
  "error": "unauthorized"
}
```

## Get Contact

### Endpoint: GET /api/contacts/

Headers:

- authorization: Token

Response Success:

```json
{
  "data": {
    "id": 1,
    "first_name": "joni",
    "last_name": "kurniawan",
    "phone": "083897653222",
    "email": "joni@example.com"
  },
  "message": "get all contacts"
}
```

Response Error:

```json
{
  "error": "contact not found"
}
```

## Search Contact

### Endpoint: GET /api/contact/

Headers:

- authorization: Token

Query Params:

- name: Search by first_name or last_name, using LIKE (optional)
- email: Search by email, using LIKE (optional)
- phone: Search by phone number, using LIKE (optional)
- page: number of page (default 1)
- size: size per page

Response Success:

```json
{
  "data": [
    {
      "id": 1,
      "first_name": "joni",
      "last_name": "kurniawan",
      "phone": "083897653222",
      "email": "joni@example.com"
    },
    {
      "id": 2,
      "first_name": "tono",
      "last_name": "suwarman",
      "phone": "083897653233",
      "email": "tono@example.com"
    }
  ],
  "paging": {
    "page": 1,
    "total_page": 3,
    "total_item": 30
  }
}
```

Response Error:

```json
{
  "error": "unauthorized"
}
```

## Remove Contact

### Endpoint: DELETE /api/contacts/:id

Headers:

- authorization: Token

Response Success:

```json
{
  "message": "success deleting contact"
}
```

Response Error:

```json
{
  "message": "Unauthorized"
}
```
