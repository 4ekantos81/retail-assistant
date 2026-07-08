const openapi = {
  openapi: "3.1.0",
  info: {
    title: "Retail Assistant API",
    version: "1.0.0"
  },
  servers: [
    { url: "https://retail-assistant.4ekantos81.workers.dev" }
  ],
  paths: {
    "/chat": {
      post: {
        operationId: "askRetailAssistant",
        summary: "Отправить сообщение Retail Assistant",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["message"],
                properties: {
                  message: {
                    type: "string",
                    description: "Сообщение пользователя"
                  }
                }
              }
            }
          }
        },
        responses: {
          "200": {
            description: "Ответ Retail Assistant",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    ok: { type: "boolean" },
                    answer: { type: "string" }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/openapi.json") {
      return Response.json(openapi);
    }

    if (request.method === "GET") {
      return Response.json({
        status: "ok",
        service: "Retail Assistant API",
        endpoints: ["/chat", "/openapi.json"]
      });
    }

    if (url.pathname === "/chat" && request.method === "POST") {
      const body = await request.json();

      const response = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.OPENAI_API_KEY}`,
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
        answer: data.output_text || JSON.stringify(data)
      });
    }

    return Response.json({ error: "Not found" }, { status: 404 });
  }
};
