import { createAdminClient } from "@/utils/supabase/admin";
import { createHmac } from "crypto";

export async function POST(request: Request) {
  const userData = await request.json();
  const botToken = process.env.TELEGRAM_BOT_TOKEN!;

  // Verify Telegram data integrity
  const checkString = Object.keys(userData)
    .filter((key) => key !== "hash")
    .sort()
    .map((key) => `${key}=${userData[key]}`)
    .join("\n");

  const secret = createHmac("sha256", "WebAppData").update(botToken).digest();
  const hash = createHmac("sha256", secret).update(checkString).digest("hex");

  if (hash !== userData.hash) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Use admin client to sign in or create user
  const supabaseAdmin = createAdminClient();
  const telegramId = String(userData.id);

  // Check if user already exists with this telegram_id in identities
  const { data: existingUser } = await supabaseAdmin.auth.admin.listUsers();
  const match = existingUser?.users.find((u: any) =>
    u.identities?.some(
      (i: any) => i.provider === "telegram" && i.identity_data?.sub === telegramId
    )
  );

  let userId: string;

  if (match) {
    userId = match.id;
  } else {
    // Create new user with email placeholder and link Telegram identity
    const email = `telegram_${telegramId}@quickhire.app`;
    const password = crypto.randomUUID();

    const { data: newUser, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: {
        full_name: userData.first_name || userData.username || "Telegram User",
        telegram_id: telegramId,
      },
    });

    if (error) {
      return Response.json({ error: error.message }, { status: 500 });
    }

    userId = newUser.user.id;

    // Link the Telegram identity manually (so they can log in again)
    await supabaseAdmin.auth.admin.updateUserById(userId, {
      identities: [
        {
          provider: "telegram",
          identity_data: { sub: telegramId, ...userData },
        },
      ],
    });
  }

  // Generate a session for the user by signing them in
  const { data: sessionData, error: signInError } =
    await supabaseAdmin.auth.admin.generateLink({
      type: "magiclink",
      email: `telegram_${telegramId}@quickhire.app`,
    });

  if (signInError || !sessionData) {
    return Response.json({ error: "Could not create session" }, { status: 500 });
  }

  // Return a response that sets the session cookies
  const response = Response.json({ success: true });
  // We'll handle session setting via Supabase-js in the client after the API call.
  // Instead, we return the access token to the client.
  // Actually simpler: generate an access token and send it to client to set session.
  const { data: signIn, error: tokenError } =
    await supabaseAdmin.auth.admin.createUserSession({ userId });

  if (tokenError || !signIn.session) {
    return Response.json({ error: "Session creation failed" }, { status: 500 });
  }

  response.headers.set(
    "Set-Cookie",
    `sb-access-token=${signIn.session.access_token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${signIn.session.expires_in}`
  );
  response.headers.append(
    "Set-Cookie",
    `sb-refresh-token=${signIn.session.refresh_token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${signIn.session.expires_in}`
  );

  return response;
}
