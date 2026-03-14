import { NextResponse } from "next/server";
import path from "path";
import fs from "fs";

export async function GET() {
  try {
    const uploadDir = path.join(process.cwd(), "public/uploads");
    
    if (!fs.existsSync(uploadDir)) {
      return NextResponse.json({ images: [] });
    }

    const files = fs.readdirSync(uploadDir);
    
    // Filter for image files just in case
    const images = files
      .filter(file => /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(file))
      .map(file => ({
        name: file,
        url: `/uploads/${file}`,
        createdAt: fs.statSync(path.join(uploadDir, file)).mtime
      }))
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()); // Newest first

    return NextResponse.json({ images });
  } catch (error) {
    console.error("Error listing images:", error);
    return NextResponse.json({ error: "Failed to list images." }, { status: 500 });
  }
}
