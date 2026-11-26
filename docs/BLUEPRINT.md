# Product Admin Dashboard: Blueprint

A learning project: Next.js (App Router) + Redux Toolkit + Axios, using the free [DummyJSON](https://dummyjson.com) API.
Login: `emilys` / `emilyspass`

## 1. Architecture

```mermaid
flowchart TD
    MW["middleware.js<br/>route guard"] --> Pages

    subgraph Pages["Pages (app/)"]
        Login["/login"]
        List["/products"]
        Detail["/products/[id]"]
    end

    Pages --> Shared

    subgraph Shared["Shared client logic"]
        Navbar["Navbar"]
        Hook["useAuth hook"]
        Store["Redux store<br/>authSlice"]
    end

    Shared --> AuthApi["libs/api/auth.js"]
    Shared --> ProdApi["libs/api/product.js"]
    AuthApi --> Axios["libs/axios.js<br/>token + refresh"]
    ProdApi --> Axios
    Axios --> API[("DummyJSON API")]
```

## 2. Login flow

```mermaid
sequenceDiagram
    actor U as User
    participant L as Login page
    participant H as useAuth
    participant S as authSlice
    participant A as Axios
    participant D as DummyJSON
    U->>L: submit username + password
    L->>H: login()
    H->>S: dispatch(login thunk)
    S->>A: POST /auth/login
    A->>D: request
    D-->>A: accessToken + refreshToken + user
    S->>S: save cookies, set user in state
    L->>U: redirect to /products
```

## 3. Folder structure (target)

```
app/
  layout.js            root layout (store + navbar)
  page.js              redirects to /products
  login/page.js
  products/
    page.js            list, search, sort, pagination
    [id]/page.js       detail
components/            Navbar, ProductTable, ProductForm ...
hooks/useAuth.js
libs/
  axios.js             instance + interceptors
  api/auth.js
  api/product.js
store/                 store.js, authSlice.js, StoreProvider.js
middleware.js          route protection
docs/BLUEPRINT.md
```

## 4. Roadmap

Each step = one working app = one commit = one push.

| Step | Phase | What we build | What you learn | Commit message |
|------|-------|---------------|----------------|----------------|
| 0 | Foundation | Repo, Next.js scaffold, push to GitHub | App Router, git remote | `chore: init next app` |
| 1 | Foundation | Root layout + static Navbar | Layouts, Tailwind, `Link` | `feat: layout and navbar shell` |
| 2 | Foundation | Axios instance + interceptors | Interceptors, token refresh | `feat: axios client` |
| 3 | Auth | Redux store, `authSlice`, provider | Slices, thunks, `"use client"` | `feat: redux auth store` |
| 4 | Auth | Login page + `useAuth` hook | Forms, custom hooks, cookies | `feat: login flow` |
| 5 | Auth | Route guard | Middleware, redirects | `feat: protect product routes` |
| 6 | Products | Product list page | Fetching, loading and error states | `feat: product list` |
| 7 | Products | Sorting + pagination | Query params, `skip`/`limit` | `feat: sort and paginate` |
| 8 | Products | Search + category filter | Debounce, `AbortController` | `feat: search and filter` |
| 9 | Products | Detail page | Dynamic routes, 404 handling | `feat: product detail` |
| 10 | Ship | Add / edit / delete | Forms, optimistic UI | `feat: product crud` |
| 11 | Ship | Polish, README, Vercel deploy | Env vars, deployment | `docs: readme and deploy` |

## 5. Progress

- [ ] 0 Repo + setup
- [ ] 1 Navbar shell
- [ ] 2 Axios client
- [ ] 3 Redux store
- [ ] 4 Login + hook
- [ ] 5 Route guard
- [ ] 6 Product list
- [ ] 7 Sort + pagination
- [ ] 8 Search + filter
- [ ] 9 Detail page
- [ ] 10 CRUD forms
- [ ] 11 Deploy
