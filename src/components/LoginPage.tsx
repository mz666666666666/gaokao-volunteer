import { FormEvent, useState } from "react";
import { verifyAccount } from "../data/demoAccounts";
import "./LoginPage.css";

type LoginPageProps = {
  onSuccess: (username: string) => void;
};

export function LoginPage({ onSuccess }: LoginPageProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setError("");

    const name = username.trim();
    if (!name || !password) {
      setError("请输入账号和密码");
      return;
    }

    setSubmitting(true);
    // 前端校验演示账号；后续可替换为腾讯云数据库/API 校验
    window.setTimeout(() => {
      if (verifyAccount(name, password)) {
        onSuccess(name);
      } else {
        setError("账号或密码错误");
      }
      setSubmitting(false);
    }, 180);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">
          <p className="login-eyebrow">高考志愿填报助手</p>
          <h1>账号登录</h1>
          <p className="login-desc">请使用发放的账号密码登录后使用系统</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <label>
            账号
            <input
              type="text"
              name="username"
              autoComplete="username"
              placeholder="请输入账号"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </label>

          <label>
            密码
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              placeholder="请输入密码"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          {error ? <p className="login-error" role="alert">{error}</p> : null}

          <button type="submit" className="login-submit" disabled={submitting}>
            {submitting ? "登录中..." : "登录"}
          </button>
        </form>
      </div>
    </div>
  );
}
