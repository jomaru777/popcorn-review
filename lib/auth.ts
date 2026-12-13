//Googleログインとログアウトの処理
import {
  GoogleAuthProvider,//Google認証を利用する準備
  signInWithPopup,//Googleログイン画面を開く
  signOut //ログアウトする
} from "firebase/auth";

import { auth } from "./firebase";

// Google認証プロバイダを作成
const provider = new GoogleAuthProvider();

// Googleログイン
export const loginWithGoogle = async () => {
  const result = await signInWithPopup(auth, provider);

  return result.user;//ログインしたユーザー情報
};

// ログアウト
export const logout = async () => {
  await signOut(auth);
};