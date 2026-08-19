export default {
  name: 'clear',
  description: 'Clears the terminal screen.',
  execute: (args, terminalContext) => {
    terminalContext.clearScreen(); 
    return ''; 
  }
};
