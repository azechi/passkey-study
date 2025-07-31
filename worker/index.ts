export default {
  async fetch(_request): Promise<Response> {
    const data = {
      hello: "world",
    };

    return Response.json(data);
  },
} satisfies ExportedHandler;