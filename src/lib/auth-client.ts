import { createAuthClient } from "better-auth/react";
import { adminClient, inferAdditionalFields } from "better-auth/client/plugins";
import { ac, roles } from "./permissions";

export const authClient = createAuthClient({
  plugins: [
    adminClient({ ac, roles }),
    inferAdditionalFields({
      user: { requestedRole: { type: "string", required: false } },
    }),
  ],
});

export const { signIn, signUp, signOut, useSession } = authClient;
