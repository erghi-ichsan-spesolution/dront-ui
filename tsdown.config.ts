import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig, type UserConfig } from 'tsdown';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const excludeDirs = ['example', 'utils'];

const getEntries = () => {
  const srcDir = path.resolve('src');
  const entries = [
    {
      dirName: '',
      outDir: 'dist',
      input: './src/index.ts'
    }
  ];

  const folders = fs
    .readdirSync(srcDir)
    .filter(dirName => !excludeDirs.includes(dirName))
    .map(dirName => {
      const dirPath = path.join(srcDir, dirName);

      return {
        dirName,
        dirPath,
        fileName: fs.existsSync(`${dirPath}/index.ts`) ? `index.ts` : `index.tsx`
      };
    })
    .filter(({ dirPath, fileName }) => {
      return fs.statSync(dirPath).isDirectory() && fs.existsSync(`${dirPath}/${fileName}`);
    });

  // Add subpaths to exports
  for (const { dirName, fileName } of folders) {
    entries.push({
      dirName,
      outDir: `dist/${dirName}`,
      input: `./src/${dirName}/${fileName}`
    });
  }

  return entries;
};

const userConfigs = getEntries().map<UserConfig>(entry => {
  return {
    entry: entry.input,
    platform: 'neutral',
    dts: true,
    outDir: entry.outDir,
    tsconfig: path.join(__dirname, 'tsconfig.build.json'),
    target: false,
    outputOptions: {
      preserveModules: true,
      entryFileNames: '[name].js'
    }
  };
});

export default defineConfig(userConfigs);
