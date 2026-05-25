import React, { useEffect, useState } from 'react';
import styles from './ResumeStyles.module.css';

const PUBLIC_PDF = '/Gabriel_Narcelio_QA.pdf';

export default function Resume() {
  const [blobUrl, setBlobUrl] = useState(null);

  useEffect(() => {
    let revoked = false;
    fetch(PUBLIC_PDF)
      .then((res) => res.blob())
      .then((blob) => {
        if (revoked) return;
        const url = URL.createObjectURL(blob);
        setBlobUrl(url);
      })
      .catch(() => setBlobUrl(null));

    return () => {
      revoked = true;
      if (blobUrl) URL.revokeObjectURL(blobUrl);
    };
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.controls}>
        <a href={PUBLIC_PDF} target="_blank" rel="noreferrer" download="Gabriel_Narcelio_QA.pdf">
          <button className={styles.download}>Baixar Currículo (PDF)</button>
        </a>
        <a href="/" className={styles.back}>Voltar</a>
      </div>
      <div className={styles.viewer}>
        {blobUrl ? (
          <iframe src={blobUrl} title="Currículo Gabriel Narcelio" frameBorder="0" />
        ) : (
          <div style={{color:'var(--text-color)',padding:20}}>Carregando currículo...</div>
        )}
      </div>
    </div>
  );
}
