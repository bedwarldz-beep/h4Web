const sleep = (ms) => new Promise(r => setTimeout(r, ms));

export default async function handler(req, res) {
  const { code, state, error } = req.query;

  if (error) return res.redirect('/?auth=cancelled');
  if (!code) return res.redirect('/?auth=error');

  // verify state
  const cookieState = (req.headers.cookie || '')
    .split(';')
    .find(c => c.trim().startsWith('discord_state='))
    ?.split('=')[1]?.trim();

  if (!cookieState || cookieState !== state) {
    return res.redirect('/?auth=invalid_state');
  }

  const clientId     = process.env.DISCORD_CLIENT_ID     || '1492621104592715959';
  const clientSecret = process.env.DISCORD_CLIENT_SECRET || 'crEXQhOFwK7OToQ9Hx9jGdNySfTW5Njs';
  const redirectUri  = process.env.DISCORD_REDIRECT_URI  || 'https://i-mo-community.vercel.app/api/discord/callback';
  const serverId     = process.env.DISCORD_SERVER_ID     || '1492621104592715959';

  try {
    // 1) Exchange code for token
    const tokenRes = await fetch('https://discord.com/api/oauth2/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        grant_type: 'authorization_code',
        code,
        redirect_uri: redirectUri,
      }).toString(),
    });

    if (!tokenRes.ok) {
      const errText = await tokenRes.text();
      console.error('Token exchange failed:', errText);
      return res.redirect('/?auth=token_error');
    }

    const tokens = await tokenRes.json();
    const accessToken = tokens.access_token;

    // small delay to avoid rate limit
    await sleep(400);

    // 2) Get user info
    const userRes = await fetch('https://discord.com/api/users/@me', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (!userRes.ok) return res.redirect('/?auth=user_error');
    const user = await userRes.json();

    await sleep(400);

    // 3) Check guild membership
    const guildsRes = await fetch('https://discord.com/api/users/@me/guilds', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    let isMember = false;
    if (guildsRes.ok) {
      const guilds = await guildsRes.json();
      isMember = Array.isArray(guilds) && guilds.some(g => g.id === serverId);
    }

    // 4) Build session
    const sessionData = {
      id: user.id,
      username: user.username,
      discriminator: user.discriminator || '0',
      avatar: user.avatar
        ? `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png`
        : `https://cdn.discordapp.com/embed/avatars/${parseInt(user.discriminator || '0') % 5}.png`,
      isMember,
    };

    const encoded = Buffer.from(JSON.stringify(sessionData)).toString('base64');

    res.setHeader('Set-Cookie', [
      `discord_state=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax`,
      `discord_session=${encoded}; HttpOnly; Path=/; Max-Age=604800; SameSite=Lax`,
    ]);

    return res.redirect('/?auth=success');

  } catch (err) {
    console.error('OAuth error:', err);
    return res.redirect('/?auth=error');
  }
}
