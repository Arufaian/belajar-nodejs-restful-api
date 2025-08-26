# Address spec

## Create Address

### Endpoint: POST /api/contact/:contactId/addresses

Headers:

- authorization: Token

Request Body:

```json
{
  "street": "jalan jalan santai",
  "city": "tenggarong",
  "province": "Bontan",
  "country": "wakanda",
  "postal-code": "18197"
}
```

Response Success:

```json
{
  "data": {
    "id": 1,
    "street": "jalan jalan santai",
    "city": "tenggarong",
    "province": "Bontan",
    "country": "wakanda",
    "postal-code": "18197"
  }
}
```

Response Error:

```json
{
  "error": "city should't be empty"
}
```

## Update Address

### Endpoint: PUT /api/contact/:contactId/addresses/:addressId

Headers:

- authorization: Token

Request Body:

```json
{
  "street": "jalan jalan ngebut",
  "city": "depok",
  "province": "jawa barat",
  "country": "wakanda",
  "postal-code": "18177"
}
```

Response Success:

```json
{
  "data": {
    "id": 1,
    "street": "jalan jalan ngebut",
    "city": "depok",
    "province": "jawa barat",
    "country": "wakanda",
    "postal-code": "18177"
  },
  "message": "update address successfully"
}
```

Response Error:

```json
{
  "error": "unauthorized"
}
```

## Get Address

### Endpoint: GET /api/contact/:contactId/addresses/:addressId

Headers:

- authorization: Token

Response Success:

```json
{
  "data": {
    "data": 1,
    "street": "jalan jalan ngebut",
    "city": "depok",
    "province": "jawa barat",
    "country": "wakanda",
    "postal-code": "18177"
  }
}
```

Response Error:

```json
{
  "error": "address not found"
}
```

## List Address

### Endpoint: /api/contact/:contactId/addresses

Headers:

- authorization: Token

Response Success:

```json
{
  "data": [
    {
      "data": 1,
      "street": "jalan jalan ngebut",
      "city": "depok",
      "province": "jawa barat",
      "country": "wakanda",
      "postal-code": "18177"
    },

    {
      "data": 2,
      "street": "jalan jalan ke kota mati",
      "city": "serang",
      "province": "banten",
      "country": "wakanda",
      "postal-code": "18155"
    }
  ]
}
```

Response Error:

```json
{
  "error": "unauthorized"
}
```

## Remove Address

### Endpoint: /api/contact/:contactId/addresses/:addressId

Headers:

- authorization: Token

Response Success:

```json
{
  "message": "removing address sucessfully"
}
```

Response Error:

```json
{
  "error": "address not found"
}
```
