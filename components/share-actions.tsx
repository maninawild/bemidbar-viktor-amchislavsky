"use client";

import { useState } from "react";

type ShareActionsProps = {
  title: string;
};

export function ShareActions({ title }: ShareActionsProps) {
  const [status, setStatus] = useState("");

  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({ title, url: window.location.href });
        setStatus("Ссылка отправлена.");
        return;
      }

      await navigator.clipboard.writeText(window.location.href);
      setStatus("Ссылка скопирована.");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setStatus("Не удалось поделиться. Скопируйте адрес из строки браузера.");
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setStatus("Ссылка скопирована.");
    } catch {
      setStatus("Не удалось скопировать ссылку.");
    }
  }

  return (
    <div className="share-actions" aria-label="Поделиться публикацией">
      <span>Поделиться</span>
      <button type="button" onClick={share}>Отправить</button>
      <button type="button" onClick={copy}>Скопировать ссылку</button>
      <span className="share-status" role="status" aria-live="polite">{status}</span>
    </div>
  );
}
