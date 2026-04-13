export default function handler(req, res) {
  const clientId = process.env.DISCORD_CLIENT_ID || '1492621104592715959';
  const redirectUri = process.env.DISCORD_REDIRECT_URI || 'https://i-mo-community.vercel.app/api/discord/callback';

  const state = Math.random().toString(36).substring(2, 18);

  // store state in cookie for verification
  res.setHeader('Set-Cookie', `discord_state=${state}; HttpOnly; Path=/; Max-Age=600; SameSite=Lax`);

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: 'identify guilds',
    state,
  });

  res.redirect(`https://discord.com/api/oauth2/authorize?${params.toString()}`);
}
