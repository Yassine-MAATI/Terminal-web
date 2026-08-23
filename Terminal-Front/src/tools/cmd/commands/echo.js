export default {
  name: 'echo',
  description: 'Prints the provided text back to the terminal.',
  execute: (args) => { 
    return args.join(' '); 
  }
};
