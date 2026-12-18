"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Icon } from "./ui-icon";

export function Film({ poster = false }: { poster?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  function play() {
    if (!dialog.current?.open) dialog.current?.showModal();
    const video = player.current;
    if (!video) return;
    if (failed) {
      setFailed(false);
      video.load();
    }
    void video.play().catch(() => {
      if (video.error) setFailed(true);
    });
  }

  return <>
    <button className={poster ? "film-poster" : "play-link"} onClick={play} aria-haspopup="dialog" type="button" aria-label={poster ? "Pogledajte video o studiju, 12 sekundi" : undefined}>
      {poster && <Image src="/work/studio-poster.webp" unoptimized alt="" width={1280} height={720} sizes="(min-width: 800px) 54vw, 93vw" />}
      <span className="play-mark" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 16 16"><path d="M4 2v12l10-6Z" fill="currentColor" /></svg></span>
      {!poster && <>Studio u pokretu <time dateTime="PT12S">00:12</time></>}
    </button>
    <dialog className="studio-dialog cinema" ref={dialog} aria-label="Studio u pokretu" onClose={() => {
      if (player.current) {
        player.current.pause();
        player.current.currentTime = 0;
      }
    }} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      <div>
        <button type="button" className="round close" aria-label="Zatvorite video" onClick={() => dialog.current?.close()}><Icon name="close" /></button>
        <video ref={player} preload="none" playsInline controls aria-label="deweb, promotivni video bez zvuka" src="/work/deweb-studio.mp4" onError={() => setFailed(true)} />
        {failed && <p role="alert">Video se nije učitao. <button onClick={play}>Pokušajte ponovno</button></p>}
        <p className={failed ? "" : "sr-only"}>Studio deweb povezuje strategiju, web i aplikacije, video oglase za društvene mreže te AI automatizaciju. Razgovarajmo o projektu na deweb.hr.</p>
      </div>
    </dialog>
  </>;
}
