import {
  collection,
  doc,
  setDoc,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  getDocs,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from "firebase/storage";
import { db, storage } from "./firebase";
import { AUTO_APPROVE_HOURS } from "./constants";

/* ---------------- USERS ---------------- */

export async function ensureUserProfile(user) {
  const ref_ = doc(db, "users", user.uid);
  const snap = await getDoc(ref_);
  if (!snap.exists()) {
    await setDoc(ref_, {
      uid: user.uid,
      email: user.email,
      name: user.displayName || user.email.split("@")[0],
      role: "student",
      bio: "",
      department: "",
      createdAt: serverTimestamp(),
    });
    const fresh = await getDoc(ref_);
    return fresh.data();
  }
  return snap.data();
}

export async function updateUserProfile(uid, data) {
  await updateDoc(doc(db, "users", uid), data);
}

/* ------------- AUTO-APPROVE HELPER ------------- */
// Lightweight, no-backend way to honour "auto-approve after 24h if admin
// hasn't reviewed it yet". Runs whenever the public feed is loaded.
async function autoApproveStale(collectionName) {
  const cutoff = Timestamp.fromMillis(
    Date.now() - AUTO_APPROVE_HOURS * 60 * 60 * 1000
  );
  const q = query(
    collection(db, collectionName),
    where("status", "==", "pending")
  );
  const snap = await getDocs(q);
  const updates = [];
  snap.forEach((d) => {
    const data = d.data();
    if (data.createdAt && data.createdAt.toMillis() <= cutoff.toMillis()) {
      updates.push(
        updateDoc(doc(db, collectionName, d.id), {
          status: "approved",
          reviewedBy: "auto-approve",
          reviewedAt: serverTimestamp(),
        })
      );
    }
  });
  if (updates.length) await Promise.all(updates);
}

/* ---------------- PHOTOS ---------------- */

export async function uploadPhoto({ file, caption, user }) {
  const path = `photos/${user.uid}/${Date.now()}-${file.name}`;
  const storageRef = ref(storage, path);
  await uploadBytes(storageRef, file);
  const imageUrl = await getDownloadURL(storageRef);

  await addDoc(collection(db, "photos"), {
    imageUrl,
    storagePath: path,
    caption: caption || "",
    uploadedBy: user.uid,
    uploadedByName: user.displayName || user.email,
    status: "pending",
    createdAt: serverTimestamp(),
  });
}

export async function fetchApprovedPhotos() {
  await autoApproveStale("photos");
  const q = query(
    collection(db, "photos"),
    where("status", "==", "approved"),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function fetchPendingPhotos() {
  const q = query(
    collection(db, "photos"),
    where("status", "==", "pending"),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function reviewPhoto(id, approve) {
  await updateDoc(doc(db, "photos", id), {
    status: approve ? "approved" : "rejected",
    reviewedAt: serverTimestamp(),
  });
}

export async function fetchPhotosByUser(uid) {
  const q = query(
    collection(db, "photos"),
    where("uploadedBy", "==", uid),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function deletePhoto(photo) {
  try {
    await deleteObject(ref(storage, photo.storagePath));
  } catch (e) {
    // storage object may already be gone - ignore
  }
  await deleteDoc(doc(db, "photos", photo.id));
}

/* ---------------- DIARY ---------------- */

export async function createDiaryPost({ text, mood, user }) {
  await addDoc(collection(db, "diaryPosts"), {
    text,
    mood: mood || "",
    authorId: user.uid,
    authorName: user.displayName || user.email,
    status: "pending",
    createdAt: serverTimestamp(),
  });
}

export async function fetchApprovedDiaryPosts() {
  await autoApproveStale("diaryPosts");
  const q = query(
    collection(db, "diaryPosts"),
    where("status", "==", "approved"),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function fetchDiaryByUser(uid) {
  const q = query(
    collection(db, "diaryPosts"),
    where("authorId", "==", uid),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function fetchPendingDiaryPosts() {
  const q = query(
    collection(db, "diaryPosts"),
    where("status", "==", "pending"),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function reviewDiaryPost(id, approve) {
  await updateDoc(doc(db, "diaryPosts", id), {
    status: approve ? "approved" : "rejected",
    reviewedAt: serverTimestamp(),
  });
}

export async function deleteDiaryPost(id) {
  await deleteDoc(doc(db, "diaryPosts", id));
}

/* ---------------- ANNOUNCEMENTS ---------------- */

export async function createAnnouncement({ title, body, pinned, user }) {
  await addDoc(collection(db, "announcements"), {
    title,
    body,
    pinned: !!pinned,
    createdBy: user.uid,
    createdByName: user.displayName || user.email,
    createdAt: serverTimestamp(),
  });
}

export async function fetchAnnouncements() {
  const q = query(collection(db, "announcements"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function deleteAnnouncement(id) {
  await deleteDoc(doc(db, "announcements", id));
}

/* ---------------- EVENTS ---------------- */

export async function createEvent({ title, description, location, startAt, user }) {
  await addDoc(collection(db, "events"), {
    title,
    description,
    location,
    startAt,
    createdBy: user.uid,
    createdAt: serverTimestamp(),
  });
}

export async function fetchEvents() {
  const q = query(collection(db, "events"), orderBy("startAt", "asc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function deleteEvent(id) {
  await deleteDoc(doc(db, "events", id));
}

/* ---------------- FORUMS ---------------- */

export async function createForumPost({ category, title, body, user }) {
  await addDoc(collection(db, "forumPosts"), {
    category,
    title,
    body,
    authorId: user.uid,
    authorName: user.displayName || user.email,
    replyCount: 0,
    createdAt: serverTimestamp(),
  });
}

export async function fetchForumPosts(category) {
  const q = query(
    collection(db, "forumPosts"),
    where("category", "==", category),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function fetchForumPost(id) {
  const snap = await getDoc(doc(db, "forumPosts", id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function addForumReply({ postId, body, user }) {
  await addDoc(collection(db, "forumReplies"), {
    postId,
    body,
    authorId: user.uid,
    authorName: user.displayName || user.email,
    createdAt: serverTimestamp(),
  });
  await updateDoc(doc(db, "forumPosts", postId), {
    replyCount: (await fetchReplyCount(postId)) + 1,
  });
}

async function fetchReplyCount(postId) {
  const q = query(collection(db, "forumReplies"), where("postId", "==", postId));
  const snap = await getDocs(q);
  return snap.size;
}

export async function fetchForumReplies(postId) {
  const q = query(
    collection(db, "forumReplies"),
    where("postId", "==", postId),
    orderBy("createdAt", "asc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}
