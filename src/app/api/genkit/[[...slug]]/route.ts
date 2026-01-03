'use server';
import {NextResponse} from 'next/server';
import {ai} from '@/ai/genkit';
import '@/ai/dev';

type Params = { params: { slug?: string[] } };

export async function POST(request: Request, { params }: Params) {
	const slug = params?.slug ?? [];
	const name = slug.join('/');
	let body: any;
	try {
		body = await request.json();
	} catch (e) {
		body = undefined;
	}
	const input = body?.data ?? body;
	try {
		const result = await ai.run(name, input);
		return NextResponse.json({ result });
	} catch (err: any) {
		return NextResponse.json({ error: err?.message ?? String(err) }, { status: 500 });
	}
}

export async function GET() {
	return NextResponse.json({ ok: true, message: 'Genkit API endpoint' });
}
