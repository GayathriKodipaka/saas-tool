// functions/index.js
const functions = require("firebase-functions");
const admin = require("firebase-admin");
admin.initializeApp();
const db = admin.firestore();

/**
 * Callable: setUserRole({ targetUid, role })
 * Only callers who are admins (in user_roles) can set roles.
 */
exports.setUserRole = functions.https.onCall(async (data, context) => {
  const callerUid = context.auth?.uid;
  if (!callerUid) {
    throw new functions.https.HttpsError("unauthenticated", "Login required.");
  }
  const { targetUid, role } = data || {};
  if (!targetUid || !role) {
    throw new functions.https.HttpsError("invalid-argument", "targetUid and role required.");
  }

  // Verify caller is admin
  const callerRoleSnap = await db.doc(`user_roles/${callerUid}`).get();
  if (!callerRoleSnap.exists || callerRoleSnap.data().role !== "admin") {
    throw new functions.https.HttpsError("permission-denied", "Admins only.");
  }

  // Persist role in Firestore
  await db.doc(`user_roles/${targetUid}`).set({ role }, { merge: true });

  // (Optional but nice) also set custom claim for server-side checks in future
  await admin.auth().setCustomUserClaims(targetUid, { role });

  return { ok: true };
});
