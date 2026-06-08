export async function onRequestPost(context) {
  const body = await context.request.json();

  const account = body.account || "";

  if (!account) {
    return new Response("Bad Request", {
      status: 400
    });
  }

  const webhookUrl = context.env.DISCORD_WEBHOOK;

  await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      content: `📢 新しい送信\nXアカウント: ${account}`
    })
  });

  return new Response(
    JSON.stringify({ success: true }),
    {
      headers: {
        "Content-Type": "application/json"
      }
    }
  );
}
