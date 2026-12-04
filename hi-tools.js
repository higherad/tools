/**
 * hi-tools.js — Firebase 공통 초기화 모듈(app·auth·db)
 * index.html·login.html·macro/*·tools/* 가 import — 로그인 세션을 여기 auth 하나로 공유
 */

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.10.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.10.0/firebase-auth.js";
import { getDatabase }    from "https://www.gstatic.com/firebasejs/10.10.0/firebase-database.js";

const firebaseConfig = {
  apiKey:            "AIzaSyAF-Rn7tzIjQeyUDJKnvKTRNccsXUVsIjo",
  authDomain:        "higherad-b9d62.firebaseapp.com",
  databaseURL:       "https://higherad-b9d62-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId:         "higherad-b9d62",
  storageBucket:     "higherad-b9d62.firebasestorage.app",
  messagingSenderId: "938928195180",
  appId:             "1:938928195180:web:8209b1e02a8caabe643a49",
  measurementId:     "G-01T4L4ZGVV"
};

export const app  = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db   = getDatabase(app);

// 서버 계정을 쓰는 매크로 서버 호출용 — tools 로그인 토큰(uid tools_{id})을 붙임. 일반 <script>에서도 쓰게 window에도 둠
const authReady = new Promise(r => { const off = onAuthStateChanged(auth, () => { off(); r(); }); });
export async function authHeaders(extra = {}) {
  await authReady;
  const u = auth.currentUser;
  return u ? { ...extra, Authorization: `Bearer ${await u.getIdToken()}` } : extra;
}
window.toolsAuthHeaders = authHeaders;
