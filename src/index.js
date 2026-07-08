export default {
  async fetch(request) {
    return new Response(
      JSON.stringify({
        status: "ok",
        message: "Retail Assistant API работает"
      }),
      {
        headers: {
          "content-type": "application/json"
        }
      }
    );
  }
}
