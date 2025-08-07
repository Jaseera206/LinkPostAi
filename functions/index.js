const functions = require("firebase-functions");
const admin = require("firebase-admin");
const axios = require("axios");

admin.initializeApp();

exports.exchangeToken = functions.https.onRequest(async (req, res) => {
  const { code } = req.body;

  if (!code) {
    return res.status(400).json({ error: "Missing authorization code" });
  }

  try {
    // Step 1: Exchange LinkedIn code for access token
    const tokenResponse = await axios.post(
      "https://www.linkedin.com/oauth/v2/accessToken",
      null,
      {
        params: {
          grant_type: "authorization_code",
          code,
          redirect_uri: "http://localhost:3001/callback", // Match your env & LinkedIn app
          client_id: "78vdn1vyiovzjh",
          client_secret: "WPL_AP1.0fwPY1Nrrkcs67hd.PX5e3Q==",
        },
      }
    );

    const accessToken = tokenResponse.data.access_token;

    // Step 2: Fetch LinkedIn user profile (OpenID Connect)
    const profileRes = await axios.get("https://api.linkedin.com/v2/userinfo", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    const { sub, email, name } = profileRes.data;
    const firebaseUID = `linkedin|${sub}`;

    // Step 3: Save access token and user info in Firestore
    await admin.firestore().collection("linkedin_tokens").doc(firebaseUID).set({
      accessToken,
      email,
      name,
      createdAt: admin.firestore.Timestamp.now(),
    });

    // Step 4: Create Firebase custom token
    const firebaseToken = await admin.auth().createCustomToken(firebaseUID);

    res.json({ firebaseToken });
  } catch (error) {
    console.error(
      error.response?.data || error.message || "Unknown error"
    );
    res.status(500).json({ error: "Token exchange failed" });
  }
});
