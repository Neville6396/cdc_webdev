
import { NextResponse } from "next/server";
import { getProducts, addProduct } from "@/lib/db";
import { productSchema } from "@/lib/schema";

export async function GET() {
  return NextResponse.json(await getProducts());
}

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = productSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  await addProduct(parsed.data);
  return NextResponse.json({ success: true });
}
