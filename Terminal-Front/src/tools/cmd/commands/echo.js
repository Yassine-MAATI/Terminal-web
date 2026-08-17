export default {
  name: 'echo',
  description: 'Prints the provided text back to the terminal.',
  execute: (args, terminalContext) => { 
    return args.join(' '); 
  }
};
