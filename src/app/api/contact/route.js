import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, phone, countryCode, message } = body;

    // Server-side validations
    if (!name || name.trim().length < 3) {
      return NextResponse.json({ error: "Name must be at least 3 characters." }, { status: 400 });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    const phoneRegex = /^\d{10}$/;
    if (!phone || !phoneRegex.test(phone.replace(/[\s-]/g, ""))) {
      return NextResponse.json({ error: "Please enter a valid 10-digit number." }, { status: 400 });
    }
    if (!message || message.trim().length < 15) {
      return NextResponse.json({ error: "Message must be at least 15 characters." }, { status: 400 });
    }

    const newLead = {
      id: Date.now().toString(),
      name: name.trim(),
      email: email.trim(),
      phone: `${countryCode} ${phone.trim()}`,
      message: message.trim(),
      timestamp: new Date().toLocaleString(),
    };

    // Save to submissions.json on server disk
    const filePath = path.join(process.cwd(), "submissions.json");
    let submissions = [];
    
    if (fs.existsSync(filePath)) {
      try {
        const fileContent = fs.readFileSync(filePath, "utf8");
        submissions = JSON.parse(fileContent || "[]");
      } catch (e) {
        submissions = [];
      }
    }
    
    submissions.push(newLead);
    fs.writeFileSync(filePath, JSON.stringify(submissions, null, 2), "utf8");

    return NextResponse.json({ success: true, lead: newLead, totalCount: submissions.length });
  } catch (err) {
    console.error("POST API error:", err);
    return NextResponse.json({ error: "Server error parsing form data." }, { status: 500 });
  }
}
