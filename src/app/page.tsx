import Recorder from './Recorder';

export default function Home() {
  return (
    <main 
      className="flex min-h-screen flex-col items-center justify-between p-24"
      style={{ backgroundColor: 'white' }}
    >
      <Recorder />
    </main>
  );
}
