import Timer from "timer";

// Define your Michael Jackson playlist strictly typed
interface Track {
  id: number;
  title: string;
}

const playlist: Track[] = [
  { id: 1, title: "You Are Not Alone" },
  { id: 2, title: "Billie Jean" },
  { id: 3, title: "Beat It" },
  { id: 4, title: "Human Nature" },
  { id: 5, title: "Heal The World" }
];

let activeTrackIdx: number = 0;

function changeTrack(): void {
  activeTrackIdx = (activeTrackIdx + 1) % playlist.length;
  const current = playlist[activeTrackIdx];
  
  // Custom console logs will pipe back to your VS Code terminal
  console.log(`[JUKEBOX] Switched to Track #${current.id}: ${current.title}`);
}

// Emulate hardware ticks/clicks every 4 seconds
Timer.repeat(() => {
  changeTrack();
}, 4000);

console.log("AtomS3 TypeScript Console Jukebox Initialized!");