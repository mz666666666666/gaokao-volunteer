import { FormEvent, useState } from "react";
import { verifyAccount } from "../data/demoAccounts";

type HeroLoginProps = {
  onSuccess: (username: string) => void;
};

export function HeroLogin({ onSuccess }: HeroLoginProps) {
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
    <form className="hero-login" onSubmit={handleSubmit} noValidate>
      <p className="hero-login-title">账号登录</p>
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
      {error ? <p className="hero-login-error" role="alert">{error}</p> : null}
      <button type="submit" className="hero-login-submit" disabled={submitting}>
        {submitting ? "登录中..." : "登录"}
      </button>
    </form>
  );
}
