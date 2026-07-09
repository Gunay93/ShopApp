# 🛒 ShopApp - React Native E-Commerce App

A modern mobile shopping application built with **React Native + Expo**.
The app includes product browsing, search, favorites, cart management, order tracking and API integration.

## 📱 Features

### 🛍 Products

* Fetch products from REST API
* Product listing
* Product detail page
* Product search
* Loading skeleton UI
* Error handling
* Empty states

### ❤️ Favorites

* Add/remove products from favorites
* Favorite state management with Zustand

### 🛒 Cart

* Add products to cart
* Increase/decrease quantity
* Remove products
* Persistent cart storage with AsyncStorage
* Cart total calculation

### 📦 Orders

* Create orders
* Order history
* Order detail page
* Order progress tracking

### ⚡ User Experience

* Animated skeleton loading
* Lottie empty/error animations
* Toast notifications
* Smooth UI animations with Reanimated

---

## 🛠 Technologies

* React Native
* Expo
* TypeScript
* Expo Router
* React Query (TanStack Query)
* Axios
* Zustand
* AsyncStorage
* React Native Reanimated
* Lottie Animations
* React Native Toast Message

---

## 🌐 API

Products are fetched from:

Fake Store API

```
https://fakestoreapi.com
```

---

## 📂 Project Structure

```
src
├── api
│   └── products.ts
│
├── components
│   ├── ProductCard
│   ├── EmptyState
│   └── Skeletons
│
├── hooks
│   ├── useProducts.ts
│   └── useProduct.ts
│
├── store
│   └── cart-store.ts
│
├── types
│   ├── product.ts
│   └── order.ts
│
└── app
    ├── index.tsx
    ├── product/[id].tsx
    └── orders
```

---

## 🚀 Installation

Clone the repository:

```bash
git clone https://github.com/username/ShopApp.git
```

Install dependencies:

```bash
npm install
```

Start the project:

```bash
npx expo start
```

Run on Android:

```bash
npx expo run:android
```

---

## 📦 Build

Android production build:

```bash
npx eas build -p android
```

---

## 🎯 Future Improvements

* User authentication
* Profile page
* Dark mode
* Push notifications
* Backend integration
* Payment system

---

## 👨‍💻 Author

**Günay**

Frontend Developer

Skills:

* React
* TypeScript
* Next.js
* React Native
* Expo

---

⭐ If you like this project, feel free to star the repository.