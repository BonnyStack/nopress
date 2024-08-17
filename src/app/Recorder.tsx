"use client"; // Questo contrassegna il componente come Client Component

import React, { useState, useEffect, useRef } from 'react';
import MicRecorder from 'mic-recorder-to-mp3';

const Recorder: React.FC = () => {
  const [recorder, setRecorder] = useState(new MicRecorder({ bitRate: 128 }));
  const [isRecording, setIsRecording] = useState(false);
  const [blobURL, setBlobURL] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(10); // 10 secondi
  const countdownRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startRecording = () => {
    navigator.mediaDevices.getUserMedia({ audio: true }).then(() => {
      recorder.start().then(() => {
        setIsRecording(true);
        setTimeLeft(10);
        if (countdownRef.current) {
          countdownRef.current.style.width = '100%';
          countdownRef.current.style.backgroundColor = 'red'; // Cambia colore a rosso quando inizia la registrazione
        }
        intervalRef.current = setInterval(() => {
          setTimeLeft((prev) => prev - 1);
        }, 1000);
      }).catch((e: any) => console.error(e));
    }).catch((e: any) => {
      console.error("Permesso per il microfono non concesso: ", e);
      alert("Permesso per il microfono non concesso. Abilita i permessi per registrare.");
    });
  };

  const stopRecording = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    recorder.stop().getMp3().then(([buffer, blob]) => {
      const blobURL = URL.createObjectURL(blob);
      setBlobURL(blobURL);
      setIsRecording(false);
      if (countdownRef.current) {
        countdownRef.current.style.width = '0';
        countdownRef.current.style.backgroundColor = 'black'; // Torna nera quando si ferma la registrazione
      }
    }).catch((e: any) => console.error(e));
  };

  useEffect(() => {
    if (timeLeft <= 0 && isRecording) {
      stopRecording();
    }
    if (countdownRef.current) {
      countdownRef.current.style.width = `${(timeLeft / 10) * 100}%`;
    }
  }, [timeLeft, isRecording]);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
      <div 
        onClick={isRecording ? stopRecording : startRecording} 
        style={{
          display: 'inline-block',
          width: '50px',
          height: '50px',
          backgroundImage: `url(${isRecording ? '/Images/stop-icon.svg' : '/Images/microphone-icon.svg'})`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          cursor: 'pointer',
          transition: 'background-image 0.3s ease'
        }}
      />
      <div
        style={{
          position: 'relative',
          height: '5px',
          width: '300px', // Larghezza fissa per il frame
          backgroundColor: 'gray', // Colore del frame
          marginLeft: '20px',
        }}
      >
        <div
          ref={countdownRef}
          style={{
            height: '100%',
            backgroundColor: isRecording ? 'red' : 'black', // Inizia nero, diventa rosso durante la registrazione
            width: '100%',
            transition: 'width 1s linear, background-color 0.3s ease', // Transizione liscia tra i colori
          }}
        />
      </div>
      {blobURL && (
        <div style={{ marginTop: '20px', width: '100%' }}>
          <a 
            href={blobURL} 
            download="recording.mp3"
            style={{
              padding: '10px 20px',
              fontSize: '16px',
              backgroundColor: '#008CBA',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              textDecoration: 'none'
            }}
          >
            Download Recording
          </a>
        </div>
      )}
    </div>
  );
}

export default Recorder;






