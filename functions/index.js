const functions = require("firebase-functions");
const admin = require("firebase-admin");
const axios = require("axios");

admin.initializeApp();

exports.exchangeToken = functions.https.onRequest(async (req, res) => {
  const {code} = req.body;

  if (!code) {
    return res.status(400).json({error: "Missing authorization code"});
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
            redirect_uri: "http://localhost:3000/callback", // Or your production callback
            client_id: "78vdn1vyiovzjh",
            client_secret: "WPL_AP1.0fwPY1Nrrkcs67hd.PX5e3Q==",
          },
        },
    );

    const accessToken = tokenResponse.data.accessToken;

    // Step 2: Fetch LinkedIn user profile
    const profileRes = await axios.get("https://api.linkedin.com/v2/me", {
      headers: {Authorization: `Bearer ${accessToken}`},
    });

    const linkedinId = profileRes.data.id;
    const firebaseUID = `linkedin|${linkedinId}`;

    // Step 3: Save LinkedIn token in Firestore
    await admin.firestore().collection("linkedin_tokens").doc(firebaseUID).set({
      accessToken,
      createdAt: admin.firestore.Timestamp.now(),
    });

    // Step 4: Create Firebase custom token
    const firebaseToken = await admin.auth().createCustomToken(firebaseUID);

    res.json({firebaseToken});
  } catch (error) {
    console.error(
      error.response && error.response.data ?
        error.response.data :
        error.message,
    );
    res.status(500).json({error: "Token exchange failed"});
  }
});

