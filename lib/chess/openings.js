export const OPENINGS = {
  white: {
    london: {
      commentary: 
        [
          "The London was the first chess opening I studied.", 
          "The Jobava London is particularly dangerous for my opponents.", 
          "It's a solid setup, but I'm no AI programmer..."
        ],
      moves:["d4", "Nf3", "Bf4", "e3"]},
    jobava: {
      commentary: 
        [
          "The London was the first chess opening I studied.", 
          "The Jobava London has some deadly lines.", 
          "It's a solid setup, but I'm no AI programmer..."
        ],
      moves:["d4", "Nc3", "Bf4", "e4"]},
  },
  black: {
    caroKann: 
    {
      commentary:  [
         "Ah, the Caro-Kann. Solid, patient… slightly annoying to play against.",
        "You can push, but I’m not giving you anything for free.",
        "Go ahead—overextend. I’ll be here waiting."
        ],
      moves: ["c6", "d5", "Nf6", "Bf5"]}, 
    indian: {
      commentary: [
        "I’ll let you take the center… for now.",
        "Control isn’t always about occupying squares.",
        "You’ve built a center. I’ve built pressure."
        ],
      moves:["Nf6", "g6", "Bg7", "d6"]
    }, 
  },
};