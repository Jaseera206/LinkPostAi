
import { NextRequest, NextResponse } from 'next/server';
import admin from 'firebase-admin';
import axios from 'axios';

// Initialize Firebase Admin SDK
// Make sure to set the GOOGLE_APPLICATION_CREDENTIALS environment variable
// or initialize with a service account object.
if (!admin.apps.length) {
  try {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      }),
    });
  } catch (error) {
    console.error('Firebase admin initialization error', error);
  }
}

export async function POST(req: NextRequest) {
  const { code } = await req.json();

  if (!code) {
    return NextResponse.json({ error: 'Authorization code is missing' }, { status: 400 });
  }

  const linkedinClientId = process.env.LINKEDIN_CLIENT_ID;
  const linkedinClientSecret = process.env.LINKEDIN_CLIENT_SECRET;
  const redirectUri = process.env.NEXT_PUBLIC_LINKEDIN_REDIRECT_URI;

  if (!linkedinClientId || !linkedinClientSecret || !redirectUri) {
      console.error("LinkedIn credentials or redirect URI are not configured in environment variables.");
      return NextResponse.json({ error: 'Server configuration error.' }, { status: 500 });
  }
  
  try {
    // Exchange LinkedIn code for access token
    const tokenRes = await axios.post("https://www.linkedin.com/oauth/v2/accessToken", null, {
      params: {
        grant_type: "authorization_code",
        code,
        redirect_uri: redirectUri,
        client_id: linkedinClientId,
        client_secret: linkedinClientSecret,
      },
       headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });

    const accessToken = tokenRes.data.access_token;

    // Get LinkedIn user info
    const profileRes = await axios.get("https://api.linkedin.com/v2/me", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    const linkedinId = profileRes.data.id;
    const firebaseUID = `linkedin:${linkedinId}`;

    // Optional: Save token to Firestore
    await admin.firestore().collection("linkedin_tokens").doc(firebaseUID).set({
      access_token: accessToken,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    // Create Firebase custom token
    const firebaseToken = await admin.auth().createCustomToken(firebaseUID);
    
    return NextResponse.json({ firebaseToken });

  } catch (error: any) {
    console.error('Authentication failed:', error.response?.data || error.message);
    return NextResponse.json({ error: 'Authentication failed' }, { status: 500 });
  }
}
