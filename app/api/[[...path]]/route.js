import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';

let cachedClient = null;
async function getDb() {
  if (cachedClient) return cachedClient.db();
  const client = new MongoClient(process.env.MONGO_URL);
  await client.connect();
  cachedClient = client;
  return client.db();
}

function cors(res) {
  res.headers.set('Access-Control-Allow-Origin', '*');
  res.headers.set('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.headers.set('Access-Control-Allow-Headers', 'Content-Type');
  return res;
}

export async function OPTIONS() {
  return cors(new NextResponse(null, { status: 204 }));
}

export async function GET(request, { params }) {
  const path = (params?.path || []).join('/');
  if (path === '' || path === 'health') {
    return cors(NextResponse.json({ ok: true, service: 'portfolio-api' }));
  }
  return cors(NextResponse.json({ error: 'Not found' }, { status: 404 }));
}

export async function POST(request, { params }) {
  const path = (params?.path || []).join('/');
  try {
    if (path === 'contact') {
      const body = await request.json();
      const { name, email, message } = body || {};
      if (!name || !email || !message) {
        return cors(NextResponse.json({ error: 'Missing fields' }, { status: 400 }));
      }
      const db = await getDb();
      const doc = {
        id: crypto.randomUUID(),
        name, email, message,
        createdAt: new Date().toISOString(),
      };
      await db.collection('contact_messages').insertOne(doc);
      return cors(NextResponse.json({ ok: true, id: doc.id }));
    }
    return cors(NextResponse.json({ error: 'Not found' }, { status: 404 }));
  } catch (e) {
    return cors(NextResponse.json({ error: e.message || 'Server error' }, { status: 500 }));
  }
}
