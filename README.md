## Configuración

.env:
```bash
API_PORT=3000
MONGO_PORT=27017
MONGO_URI=mongodb://mongo:27017/mi_db
```

## Ejecución

```bash
docker compose up --build
```

## Endpoints

Crear vuelo: POST /flights

Body:
```json
{
  "flightCode": "LA123",
  "passengers": [
    {
      "id": 139577,
      "name": "Martín Alvarez",
      "hasConnections": false,
      "age": 2,
      "flightCategory": "Gold",
      "reservationId": "8ZC5KYVK",
      "hasCheckedBaggage": false
    }
  ]
}
```

Consular vuelos: GET /flights

Consular un vuelo por código: GET /flights/:flightCode

Actualizar un vuelo: PUT /flights/:flightCode

Body:
```json
{
  "passengers": [
    {
      "id": 139577,
      "name": "Martín Alvarez",
      "hasConnections": false,
      "age": 2,
      "flightCategory": "Gold",
      "reservationId": "8ZC5KYVK",
      "hasCheckedBaggage": false
    }
  ]
}
```

Eliminar vuelo: DELETE /flights/:flightCode