//ログイン画面
"use client";

import { loginWithGoogle, logout } from "../../lib/auth";

export default function AuthPage() {
  const handleLogin = async () => {
    try {
      const user = await loginWithGoogle();

      console.log("ログイン成功！");
      console.log(user.displayName);
      console.log(user.email);

    } catch (error) {
      console.error("ログインエラー:", error);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      console.log("ログアウトしました");
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div>
      <h1>ログイン</h1>

      <button onClick={handleLogin}>
        Googleでログイン
      </button>

      <button onClick={handleLogout}>
        ログアウト
      </button>
    </div>
  )
};
