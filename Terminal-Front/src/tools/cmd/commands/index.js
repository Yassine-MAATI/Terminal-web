import echo from './echo.js';
import clear from './clear.js';
import help from './help.js';
import cd from './cd.js';
import cp from './cp.js';
import ls from './ls.js';
import mkdir from './mkdir.js';
import mv from './mv.js';
import pwd from './pwd.js';
import rmdir from './rmdir.js';
import cat from './cat.js';
import touch from './touch.js';

export const commands = {
  [echo.name]: echo,
  [clear.name]: clear,
  [help.name]: help,
  [cd.name]: cd,
  [cp.name]: cp,
  [ls.name]: ls,
  [mkdir.name]: mkdir,
  [mv.name]: mv,
  [pwd.name]: pwd,
  [rmdir.name]: rmdir,
  [cat.name]: cat,
  [touch.name]: touch
};

