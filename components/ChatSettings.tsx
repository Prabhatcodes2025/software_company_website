"use client";

import Script from "next/script";
import { MessageCircle } from "lucide-react";
import { useRef, useState } from "react";
import styles from "./chat.module.css";

export function ChatSettings() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [allowed, setAllowed] = useState(false);
  const [failed, setFailed] = useState(false);
  const open = () => dialog.current?.showModal();

  return <>
    <button type="button" onClick={open}>Chat settings</button>
    {!allowed && <button type="button" className={styles.launch} onClick={open} aria-label="Open live chat">
      <MessageCircle aria-hidden />
    </button>}
    <dialog ref={dialog} className={styles.prompt} aria-labelledby="chat-title">
      <h2 id="chat-title">Live chat</h2>
      {failed && <p role="alert">Chat could not load. Please use our contact form.</p>}
      <p>If you allow chat, tawk.to receives your IP address, pages visited and chat messages. It uses browser storage to keep you connected and a six-month cookie to recognise returning visitors.</p>
      <p>Chat stays enabled until you reload this tab. Use Chat settings in the footer to turn it off. <a href="/privacy#cookies" target="_blank" rel="noreferrer">Privacy Policy (new tab)</a></p>
      {allowed && <p>Turning off chat reloads this page. Save any unfinished work first. Clear existing cookies in your browser settings.</p>}
      <form method="dialog">
        <button type="submit">{allowed ? "Close" : "Keep off"}</button>
        <button type="submit" onClick={() => allowed ? window.location.reload() : setAllowed(true)}>
          {allowed ? "Turn off and reload" : "Allow chat"}
        </button>
      </form>
    </dialog>
    {allowed && <Script id="tawk-to" src="https://embed.tawk.to/6ae0b1611e2fa534748c915a/1k5ur9q5s"
      onError={() => { setFailed(true); open(); }} />}
  </>;
}
