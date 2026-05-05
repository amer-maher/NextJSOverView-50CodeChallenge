export async function GET(request: Request) {
  const url = new URL(request.url);
  const q = url.searchParams.get("q") ?? "";
  return Response.json({ q });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  return Response.json({ received: body });
}

