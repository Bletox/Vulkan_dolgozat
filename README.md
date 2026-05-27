# Vulkan_dolgozat

Webprogramozás dolgozat.

## Tartalom

- vulcano → backend szerver
- vulkan → frontend alkalmazás

## Használt technológiák

- JavaScript
- Node.js
- Vite
- HTML
- CSS

## Indítás

### Backend

```bash
cd vulcano
npm install
```

## Generate conf and key

```bash
node op conf:generate
node op key:generate
```

## Migration and seeding

```bash
node op migrate
node op db:seed
```


### Frontend

```bash
cd vulkan
npm install
npm run dev
```

# Készítette:

* Név: Lengyel István
* Csoport: SZOFT I/N
* Dátum: 2026.05.23