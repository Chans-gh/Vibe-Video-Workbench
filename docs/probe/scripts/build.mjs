import {build} from 'esbuild';import {mkdir,rm,copyFile,writeFile} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true});await mkdir('dist/assets',{recursive:true});
const result=await build({entryPoints:['src/main.tsx'],outfile:'dist/app.js',bundle:true,format:'iife',platform:'browser',target:'es2020',splitting:false,minify:true,define:{'process.env.NODE_ENV':'"production"'},loader:{'.csv':'text'},metafile:true,legalComments:'linked'});
for(const name of ['index.html','style.css']) await copyFile('src/'+name,'dist/'+name);
for(const name of ['fixture.mp4','LICENSE-source.txt']) await copyFile('assets/'+name,'dist/assets/'+name);
for(const name of ['react','react-dom','scheduler']) await copyFile('node_modules/'+name+'/LICENSE','dist/assets/LICENSE-'+name+'.txt');
await mkdir('evidence',{recursive:true});await writeFile('evidence/metafile.json',JSON.stringify(result.metafile,null,2));
console.log('Built candidate classic script; browser verification still required');
