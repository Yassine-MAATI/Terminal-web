import echo from './echo.js';
import clear from './clear.js';
import help from './help.js';

export const commands = {
  [echo.name]: echo,
  [clear.name]: clear,
  [help.name]: help
};
