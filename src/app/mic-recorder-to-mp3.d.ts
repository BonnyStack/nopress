declare module 'mic-recorder-to-mp3' {
    interface Options {
      bitRate?: number;
    }
  
    class MicRecorder {
      constructor(options: Options);
      start(): Promise<void>;
      stop(): MicRecorder;
      getMp3(): Promise<[Array<Uint8Array>, Blob]>;
    }
  
    export default MicRecorder;
  }
  