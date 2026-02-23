# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/a4aff7fc-a37b-4689-b3c4-ac57eaabbcdb

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/a4aff7fc-a37b-4689-b3c4-ac57eaabbcdb) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS
- Supabase (Authentication & Database)

## Setting up Google OAuth

To enable Google sign-in functionality, you need to configure Google OAuth in your Supabase project:

1. Go to your [Supabase Dashboard](https://app.supabase.com)
2. Select your project
3. Navigate to **Authentication** > **Providers**
4. Find **Google** in the list and click on it
5. Enable the Google provider
6. Add your Google OAuth credentials:
   - **Client ID**: From Google Cloud Console
   - **Client Secret**: From Google Cloud Console
7. Add your redirect URL to the allowed redirect URLs: `http://localhost:8080/` (for development) and your production URL
8. Save the configuration

**Note**: You'll need to create a Google OAuth app in the [Google Cloud Console](https://console.cloud.google.com/) first if you haven't already.

If you see a 400 error when trying to sign in with Google, it means the OAuth provider is not configured. Use email/password authentication until Google OAuth is set up.

## Troubleshooting

### 500 Error on Sign Up

If you encounter a 500 Internal Server Error when trying to sign up, it's usually due to one of these issues:

1. **Email Confirmation Settings**: 
   - Go to Supabase Dashboard → Authentication → Settings
   - Check "Enable email confirmations" setting
   - If enabled, users need to verify email before signing in
   - If disabled, users are signed in immediately

2. **Database Triggers/Functions**:
   - Check if you have any database triggers or functions that run on user creation
   - These might be failing and causing the 500 error
   - Check Supabase Dashboard → Database → Functions for errors

3. **Row Level Security (RLS)**:
   - Ensure RLS policies are properly configured
   - Check Supabase Dashboard → Authentication → Policies

4. **Environment Variables**:
   - Ensure `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` are set correctly
   - Check your `.env` file or environment configuration

5. **Supabase Project Status**:
   - Verify your Supabase project is active and not paused
   - Check project status in Supabase Dashboard

### React Router Warnings

The React Router deprecation warnings have been addressed by enabling future flags. These warnings should no longer appear in the console.

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/a4aff7fc-a37b-4689-b3c4-ac57eaabbcdb) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
