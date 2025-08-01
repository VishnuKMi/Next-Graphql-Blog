# Turborepo starter

This Turborepo starter is maintained by the Turborepo core team.

## Using this example

Run the following command:

```sh
npx create-turbo@latest
```

## What's inside?

This Turborepo includes the following packages/apps:

### Apps and Packages

- `docs`: a [Next.js](https://nextjs.org/) app
- `web`: another [Next.js](https://nextjs.org/) app
- `@repo/ui`: a stub React component library shared by both `web` and `docs` applications
- `@repo/eslint-config`: `eslint` configurations (includes `eslint-config-next` and `eslint-config-prettier`)
- `@repo/typescript-config`: `tsconfig.json`s used throughout the monorepo

Each package/app is 100% [TypeScript](https://www.typescriptlang.org/).

### Utilities

This Turborepo has some additional tools already setup for you:

- [TypeScript](https://www.typescriptlang.org/) for static type checking
- [ESLint](https://eslint.org/) for code linting
- [Prettier](https://prettier.io) for code formatting

### Build

To build all apps and packages, run the following command:

```
cd my-turborepo

# With [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation) installed (recommended)
turbo build

# Without [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation), use your package manager
npx turbo build
yarn dlx turbo build
pnpm exec turbo build
```

You can build a specific package by using a [filter](https://turborepo.com/docs/crafting-your-repository/running-tasks#using-filters):

```
# With [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation) installed (recommended)
turbo build --filter=docs

# Without [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation), use your package manager
npx turbo build --filter=docs
yarn exec turbo build --filter=docs
pnpm exec turbo build --filter=docs
```

### Develop

To develop all apps and packages, run the following command:

```
cd my-turborepo

# With [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation) installed (recommended)
turbo dev

# Without [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation), use your package manager
npx turbo dev
yarn exec turbo dev
pnpm exec turbo dev
```

You can develop a specific package by using a [filter](https://turborepo.com/docs/crafting-your-repository/running-tasks#using-filters):

```
# With [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation) installed (recommended)
turbo dev --filter=web

# Without [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation), use your package manager
npx turbo dev --filter=web
yarn exec turbo dev --filter=web
pnpm exec turbo dev --filter=web
```

### Remote Caching

> [!TIP]
> Vercel Remote Cache is free for all plans. Get started today at [vercel.com](https://vercel.com/signup?/signup?utm_source=remote-cache-sdk&utm_campaign=free_remote_cache).

Turborepo can use a technique known as [Remote Caching](https://turborepo.com/docs/core-concepts/remote-caching) to share cache artifacts across machines, enabling you to share build caches with your team and CI/CD pipelines.

By default, Turborepo will cache locally. To enable Remote Caching you will need an account with Vercel. If you don't have an account you can [create one](https://vercel.com/signup?utm_source=turborepo-examples), then enter the following commands:

```
cd my-turborepo

# With [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation) installed (recommended)
turbo login

# Without [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation), use your package manager
npx turbo login
yarn exec turbo login
pnpm exec turbo login
```

This will authenticate the Turborepo CLI with your [Vercel account](https://vercel.com/docs/concepts/personal-accounts/overview).

Next, you can link your Turborepo to your Remote Cache by running the following command from the root of your Turborepo:

```
# With [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation) installed (recommended)
turbo link

# Without [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation), use your package manager
npx turbo link
yarn exec turbo link
pnpm exec turbo link
```

## Notes

### Google OAuth Authentication Flow

#### 1. **Initiation of Google OAuth Flow**
- **Entry Point:** User clicks the "Sign In With Google" button on the sign-in page (`/auth/signin`).
- **Frontend Action:** Button links to `${BACKEND_URL}/auth/google/login`, handled by the backend.

#### 2. **Backend Authentication Handling**
- **Route:** `GET /auth/google/login`
- **Controller:** `AuthController.googleLogin()`
- **Guard:** `GoogleAuthGuard` is applied, using Passport.js's Google OAuth 2.0 strategy.

#### 3. **Google OAuth Process**
- **Strategy:** `GoogleStrategy` configured with:
  - Client ID and Secret (from environment variables)
  - Callback URL
  - Requested scopes: `email`, `profile`
- **User Redirection:** Redirects user to Google’s OAuth consent screen.

#### 4. **Google Callback**
- **After Authentication:** Google redirects to `/auth/google/callback` with an authorization code.
- **Route:** `GET /auth/google/callback`
- **Guard:** `GoogleAuthGuard` processes the authorization code and exchanges it for user profile information.
- **Validation:** The `validate()` method in `GoogleStrategy` is called with the user's profile.

#### 5. **User Validation & Session Creation**
- **Validation:** `validate()` method calls `authService.validateGoogleUser()` with profile data.
- **User Handling:**
  - If user exists → returns the user.
  - If not → creates a new user in the database.
- **Token Generation:** On success, controller calls `authService.login()` to generate a JWT token.

#### 6. **Redirect to Frontend with Tokens**
- **Redirection:** Backend redirects to frontend callback URL with query parameters:
  - `userId`: User's ID
  - `name`: User's display name
  - `avatar`: User's profile picture URL
  - `accessToken`: JWT token for API authentication

#### 7. **Frontend Callback Handling**
- **Route:** `/api/auth/google/callback/route.ts`
- **Process:**
  - Extracts tokens and user data from the URL.
  - Verifies the access token with the backend.
  - If valid, calls `createSession()` to establish a session.
  - Redirects user to the home page (`/`).

#### 8. **Session Management**
- **Session Contains:**
  - User ID
  - Name
  - Avatar URL
  - Access token (for API requests)

#### 9. **Protected Routes**
- **Verification:** Routes are protected using `@UseGuards(JwtAuthGuard)`.
- **Token Validation:** JWT token is verified on each request.

---

## 🔑 Key Components

### Frontend
- Sign-in page with Google button
- Callback route for handling OAuth response

### Backend
- `AuthController`: Handles OAuth routes
- `GoogleStrategy`: Implements Passport.js Google OAuth
- `AuthService`: Manages user validation and token generation
- `JwtAuthGuard`: Protects routes with JWT validation

---

## 🔒 Security Considerations
- Uses **HTTPS** for all OAuth communications
- JWT tokens for **stateless authentication**
- Token verification before session creation
- **Secure** session management

---

This flow follows the **OAuth 2.0 Authorization Code Flow**, a widely adopted and secure method for third-party authentication.


## Useful Links

Learn more about the power of Turborepo:

- [Tasks](https://turborepo.com/docs/crafting-your-repository/running-tasks)
- [Caching](https://turborepo.com/docs/crafting-your-repository/caching)
- [Remote Caching](https://turborepo.com/docs/core-concepts/remote-caching)
- [Filtering](https://turborepo.com/docs/crafting-your-repository/running-tasks#using-filters)
- [Configuration Options](https://turborepo.com/docs/reference/configuration)
- [CLI Usage](https://turborepo.com/docs/reference/command-line-reference)
