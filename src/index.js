export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "GET") {
      return Response.json({
        status: "ok",
        service: "Retail Assistant API",
        endpoints: ["/chat"]
      });
    }

    if (url.pathname === "/chat" && request.method === "POST") {
      const body = await request.json();

      const response = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${env.OPENAI_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "gpt-4.1-mini",
          input: body.message || "Привет"
        })
      });

      const data = await response.json();

      return Response.json({
        ok: true,
        answer: data.output_text || data
      });
    }

    return Response.json({ error: "Not found" }, { status: 404 });
  }
};
