const ts=require('typescript'), fs=require('node:fs');
require.extensions['.ts']=function(mod,file){
  mod._compile(ts.transpileModule(fs.readFileSync(file,'utf8').replaceAll('"@/', '"../'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,file);
};
const details = require('../../lib/skills.ts').SKILL_DETAILS;
const scenarios = require('../../lib/skill-scenarios.ts').scenarios;
const practice = require('../../components/skills/practice.json');
const path = require("node:path");
const data=Object.fromEntries(details.map(s=>[s.id,{name:s.name, tasks:s.useCases,scenarios:scenarios[s.id], practice: practice[s.id]}]));
fs.writeFileSync(path.join(process.env.DEPUP_LAB,"inputs.json"),JSON.stringify(data));