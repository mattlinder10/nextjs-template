import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@/db/db";
import { nextCookies } from "better-auth/next-js";
import { sendPasswordResetEmail } from "../email/password-reset";
import { sendEmailVerificationEmail } from "../email/email-verification";
import { admin as adminPlugin } from "better-auth/plugins/admin";
import { ac, admin, user } from "../components/permissions";
import { stripe } from "@better-auth/stripe";
import { SUBSCRIPTIONS } from "../payment/products";
import { stripeClient } from "../payment/stripe";
import { handleStripeEvents } from "../payment/events";

export const auth = betterAuth({
  appName: "Better Auth Demo",
  user: {
    deleteUser: {
      enabled: true,
    },
    additionalFields: {
      // favoriteNumber: {
      //   type: "number",
      //   required: true,
      // },
    },
  },
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    sendResetPassword: async ({ user, url }) => {
      await sendPasswordResetEmail({ user, url });
    },
  },
  emailVerification: {
    autoSignInAfterVerification: true,
    sendOnSignUp: true,
    sendVerificationEmail: async ({ user, url }) => {
      await sendEmailVerificationEmail({ user, url });
    },
  },
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
      // mapProfileToUser: (profile) => {
      //   return {
      //     favoriteNumber: Number(profile.public_repos) || 0,
      //   };
      // },
    },
    discord: {
      clientId: process.env.DISCORD_CLIENT_ID!,
      clientSecret: process.env.DISCORD_CLIENT_SECRET!,
      // mapProfileToUser: () => {
      //   return {
      //     favoriteNumber: 0,
      //   };
      // },
    },
  },
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 60, // 1 minute
    },
  },
  plugins: [
    nextCookies(),
    adminPlugin({
      ac,
      roles: {
        admin,
        user,
      },
    }),
    stripe({
      stripeClient,
      stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET!,
      createCustomerOnSignUp: true,
      subscription: {
        enabled: true,
        plans: SUBSCRIPTIONS,
      },
      // handle single payments
      onEvent: handleStripeEvents,
    }),
  ],
  database: drizzleAdapter(db, {
    provider: "pg",
  }),
  hooks: {
    // after: createAuthMiddleware(async ctx => {
    //   if (ctx.path.startsWith("/sign-up")) {
    //     const user = ctx.context.newSession?.user ?? {
    //       name: ctx.body.name,
    //       email: ctx.body.email,
    //     }
    //     if (user != null) {
    //       await sendWelcomeEmail(user)
    //     }
    //   }
    // }),
  },
  databaseHooks: {
    // session: {
    //   create: {
    //     before: async (userSession) => {
    //       const membership = await db.query.member.findFirst({
    //         where: eq(member.userId, userSession.userId),
    //         orderBy: desc(member.createdAt),
    //         columns: { organizationId: true },
    //       });
    //       return {
    //         data: {
    //           ...userSession,
    //           activeOrganizationId: membership?.organizationId,
    //         },
    //       };
    //     },
    //   },
    // },
  },
});
