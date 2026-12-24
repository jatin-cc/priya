# Simple Ecommerce Backend (Django REST API) — Requirements & Table Structure

Basic Django + Django REST Framework (DRF) requirements and database table structure for a simple ecommerce app (no JWT, no complex setup).

---

## 1. Requirements (`requirements.txt`)

- `django`
- `djangorestframework`
- `django-cors-headers` (for React frontend requests)
- `pillow` (for product/category/banner images)

---

## 2. Basic Features Needed

1. **Simple Auth (No JWT)**
   - Use Django's built-in **Session Authentication** or **DRF TokenAuthentication** (single static token, no refresh/JWT).
   - Register, Login, Logout.
   - Admin access using Django's `is_staff` flag (plus built-in `/admin/` panel).
2. **Users CRUD**: Create, Read, Update, Delete users.
3. **Categories CRUD**: Create, Read, Update, Delete product categories.
4. **Products CRUD**: Create, Read, Update, Delete products linked to a category.
5. **Home Banners CRUD**: Create, Read, Update, Delete homepage banners.

---

## 3. Database Tables Structure

### 1. `users` (Built-in Django `User` model)
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `INTEGER` | Primary Key (Auto) |
| `username` | `VARCHAR(150)` | Unique, Required |
| `email` | `VARCHAR(254)` | Required |
| `password` | `VARCHAR(128)` | Hashed, Required |
| `is_staff` | `BOOLEAN` | `False` = Normal User, `True` = Admin |
| `is_active` | `BOOLEAN` | Default `True` |

### 2. `categories`
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `INTEGER` | Primary Key (Auto) |
| `name` | `VARCHAR(100)` | Unique, Required |
| `image` | `VARCHAR(255)` | Optional (`ImageField`) |
| `is_active` | `BOOLEAN` | Default `True` |

### 3. `products`
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `INTEGER` | Primary Key (Auto) |
| `category_id` | `INTEGER` | Foreign Key → `categories.id` |
| `title` | `VARCHAR(200)` | Required |
| `description` | `TEXT` | Optional |
| `price` | `DECIMAL(10, 2)` | Required |
| `stock` | `INTEGER` | Default `0` |
| `image` | `VARCHAR(255)` | Optional (`ImageField`) |
| `is_active` | `BOOLEAN` | Default `True` |

### 4. `home_banners`
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `INTEGER` | Primary Key (Auto) |
| `title` | `VARCHAR(150)` | Required |
| `image` | `VARCHAR(255)` | Required (`ImageField`) |
| `link` | `VARCHAR(255)` | Optional |
| `is_active` | `BOOLEAN` | Default `True` |

---

## 4. Simple CRUD Endpoints

### Auth
- `POST /api/register/` — Register user
- `POST /api/login/` — Login user
- `POST /api/logout/` — Logout user

### Users CRUD
- `GET /api/users/` — List users
- `POST /api/users/` — Create user
- `GET /api/users/<id>/` — Get single user
- `PUT / PATCH /api/users/<id>/` — Update user
- `DELETE /api/users/<id>/` — Delete user

### Categories CRUD
- `GET /api/categories/` — List categories
- `POST /api/categories/` — Create category (Admin)
- `GET /api/categories/<id>/` — Get single category
- `PUT / PATCH /api/categories/<id>/` — Update category (Admin)
- `DELETE /api/categories/<id>/` — Delete category (Admin)

### Products CRUD
- `GET /api/products/` — List products
- `POST /api/products/` — Create product (Admin)
- `GET /api/products/<id>/` — Get single product
- `PUT / PATCH /api/products/<id>/` — Update product (Admin)
- `DELETE /api/products/<id>/` — Delete product (Admin)

### Home Banners CRUD
- `GET /api/banners/` — List banners
- `POST /api/banners/` — Create banner (Admin)
- `GET /api/banners/<id>/` — Get single banner
- `PUT / PATCH /api/banners/<id>/` — Update banner (Admin)
- `DELETE /api/banners/<id>/` — Delete banner (Admin)
