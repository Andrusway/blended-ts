interface Settings {
 darkMode: boolean;
 fontSize: number;
 language: string; 
}


const settings: Settings = {
  darkMode: true,
  fontSize: 16,
  language: "en",
};

console.log(`Settings: ${settings}`);
console.log("Settings:", settings);
