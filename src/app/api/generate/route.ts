import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });
  const { orgName, bylawsNeeded, state, boardSize, policiesRequired } = await req.json();

  const prompt = `You are a nonprofit governance and legal compliance expert. Generate comprehensive board governance documents based on:

Organization: ${orgName || "N/A"}
State / Jurisdiction: ${state || "N/A"}
Board Size: ${boardSize || "9 members (typical nonprofit)"}
Documents Needed: ${bylawsNeeded || "Full Governance Package"}
Key Policies: ${policiesRequired || "Standard governance policies"}

Generate complete governance documents including:
1. Articles of Incorporation (for ${state || "your state"}, nonprofit standard language)
2. Nonprofit Bylaws (comprehensive, compliant with ${state || "state"} law)
3. Board Committee Structure (Executive, Finance, Governance, Fundraising/Audit)
4. Board Member Job Description & Expectations
5. Conflict of Interest Policy & Disclosure Form
6. Financial Oversight Policy
7. Executive Director / CEO Oversight Policy
8. Board Self-Assessment Process
9. Board Recruitment & Nomination Process
10. Whistleblower Policy
11. Document Retention & Records Policy

Note at the top that the organization should have these reviewed by a nonprofit attorney before adoption. Format professionally with article/section numbers.`;

  const completion = await openai.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], max_tokens: 2000, temperature: 0.7 });
  return NextResponse.json({ result: completion.choices[0].message.content });
}
